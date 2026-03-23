import { useState, useRef, useCallback, useEffect } from 'react';
import { Camera, RefreshCw, Palette, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { detailedColors, type DetailedColor, colorCategories } from '@/data/colors';

interface CameraColorRecognitionProps {
  onColorIdentified: (color: DetailedColor, category: typeof colorCategories[0]) => void;
  onStartWalk: () => void;
}

export function CameraColorRecognition({
  onColorIdentified,
  onStartWalk,
}: CameraColorRecognitionProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [identifiedColor, setIdentifiedColor] = useState<DetailedColor | null>(null);
  const [identifiedCategory, setIdentifiedCategory] = useState<typeof colorCategories[0] | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 启动相机
  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('无法访问相机:', error);
      alert('无法访问相机，请确保已授权相机权限。');
    }
  }, []);

  // 停止相机
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  // 拍照
  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/png');
        setCapturedImage(imageData);
        stopCamera();
      }
    }
  }, [stopCamera]);

  // 重置并重新开始
  const reset = useCallback(() => {
    setCapturedImage(null);
    setIdentifiedColor(null);
    setIdentifiedCategory(null);
    setIsAnalyzing(false);
    startCamera();
  }, [startCamera]);

  // AI颜色识别算法
  const identifyColor = useCallback(async (imageData: string) => {
    setIsAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // 模拟AI处理延迟

    // 从图片中提取主色调
    const canvas = document.createElement('canvas');
    const img = new Image();
    img.src = imageData;
    await new Promise(resolve => img.onload = resolve);

    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(img, 0, 0);
    const imageData2 = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData2.data;

    // 采样像素并计算平均颜色
    let r = 0, g = 0, b = 0;
    const sampleRate = Math.floor((data.length / 4) / 100); // 采样100个点

    for (let i = 0; i < data.length; i += sampleRate * 4) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
    }

    const pixelCount = data.length / (sampleRate * 4);
    r = Math.round(r / pixelCount);
    g = Math.round(g / pixelCount);
    b = Math.round(b / pixelCount);

    // 转换为HSL以更好地匹配颜色
    const [h, s, l] = rgbToHsl(r, g, b);

    // 找到最匹配的颜色分类
    let bestMatch: DetailedColor | null = null;
    let bestCategory: typeof colorCategories[0] | null = null;
    let minDistance = Infinity;

    for (const color of detailedColors) {
      const colorRgb = hexToRgb(color.hex);
      if (!colorRgb) continue;

      const [ch, cs, cl] = rgbToHsl(colorRgb[0], colorRgb[1], colorRgb[2]);

      // 计算HSL距离
      const distance = Math.sqrt(
        Math.pow(h - ch, 2) * 0.5 +
        Math.pow(s - cs, 2) * 0.3 +
        Math.pow(l - cl, 2) * 0.2
      );

      if (distance < minDistance) {
        minDistance = distance;
        bestMatch = color;
      }
    }

    // 确定颜色分类
    if (bestMatch) {
      const categoryPrefix = bestMatch.id.split('-')[0];
      const category = colorCategories.find(c => c.id === categoryPrefix);
      bestCategory = category || null;
    }

    setIsAnalyzing(false);
    if (bestMatch && bestCategory) {
      setIdentifiedColor(bestMatch);
      setIdentifiedCategory(bestCategory);
    }
  }, []);

  // 辅助函数：RGB转HSL
  function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

      switch (max) {
        case r:
          h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
          break;
        case g:
          h = ((b - r) / d + 2) / 6;
          break;
        case b:
          h = ((r - g) / d + 4) / 6;
          break;
      }
    }

    return [h * 360, s * 100, l * 100];
  }

  // 辅助函数：Hex转RGB
  function hexToRgb(hex: string): [number, number, number] | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16)
    ] : null;
  }

  // 自动识别
  useEffect(() => {
    if (capturedImage && !identifiedColor && !isAnalyzing) {
      identifyColor(capturedImage);
    }
  }, [capturedImage, identifiedColor, isAnalyzing, identifyColor]);

  // 开始时自动启动相机
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  const handleStartWalk = () => {
    if (identifiedColor && identifiedCategory) {
      onColorIdentified(identifiedColor, identifiedCategory);
      onStartWalk();
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <div className="relative overflow-hidden py-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI智能识别</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            拍照识别颜色
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            用相机拍摄物体，AI会自动识别颜色并归类
          </p>
        </div>
      </div>

      {/* Camera Section */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {/* Video/Canvas */}
            <div className="relative aspect-video bg-black/50">
              {stream && !capturedImage ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : capturedImage ? (
                <img
                  src={capturedImage}
                  alt="Captured"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <RefreshCw className="w-12 h-12 text-muted-foreground animate-spin" />
                </div>
              )}

              {/* Controls */}
              {stream && !capturedImage && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                  <Button
                    onClick={capturePhoto}
                    size="lg"
                    className="rounded-full px-8 gap-2"
                  >
                    <Camera className="w-5 h-5" />
                    拍照识别
                  </Button>
                </div>
              )}

              {/* Reset Button */}
              {capturedImage && (
                <Button
                  onClick={reset}
                  variant="secondary"
                  size="icon"
                  className="absolute top-4 right-4 rounded-full"
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
              )}
            </div>

            {/* Analysis Results */}
            {capturedImage && (
              <div className="p-6">
                {isAnalyzing ? (
                  <div className="flex items-center justify-center gap-3 py-12">
                    <RefreshCw className="w-6 h-6 text-primary animate-spin" />
                    <span className="text-lg">AI正在分析颜色...</span>
                  </div>
                ) : identifiedColor && identifiedCategory ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">识别成功</h3>
                    </div>

                    {/* Color Info */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Category */}
                      <div className="space-y-3">
                        <div className="text-sm font-medium text-muted-foreground">颜色分类</div>
                        <div
                          className="w-full h-24 rounded-xl flex items-center justify-center text-white font-bold text-xl"
                          style={{ backgroundColor: identifiedCategory.hex }}
                        >
                          {identifiedCategory.name}
                        </div>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">特点：</span>
                            <span>{identifiedCategory.description}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">示例：</span>
                            <span>{identifiedCategory.example}</span>
                          </div>
                        </div>
                      </div>

                      {/* Specific Color */}
                      <div className="space-y-3">
                        <div className="text-sm font-medium text-muted-foreground">具体颜色</div>
                        <div
                          className="w-full h-24 rounded-xl flex items-center justify-center text-white font-bold text-xl"
                          style={{ backgroundColor: identifiedColor.hex }}
                        >
                          {identifiedColor.name}
                        </div>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">描述：</span>
                            <span className="text-right flex-1 ml-2">{identifiedColor.description}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {identifiedColor.mood.map((mood, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {mood}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Start Walk Button */}
                    <Button
                      onClick={handleStartWalk}
                      size="lg"
                      className="w-full gap-2"
                    >
                      <Palette className="w-5 h-5" />
                      开始 {identifiedCategory.name} 漫步
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <X className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg">未能识别颜色，请重新拍照</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>💡 提示：拍摄清晰的物体表面，确保光线充足以获得最佳识别效果</p>
        </div>
      </div>

      {/* Hidden Canvas for Processing */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
