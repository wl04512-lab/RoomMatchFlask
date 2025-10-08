import { useState } from "react";
import { Camera, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SubmissionForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    memo: "",
    file: null as File | null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/jpg", "image/png"];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (!validTypes.includes(file.type)) {
        setErrors({ ...errors, file: "JPG 또는 PNG 파일만 업로드 가능합니다." });
        return;
      }
      if (file.size > maxSize) {
        setErrors({ ...errors, file: "파일 크기는 10MB 이하여야 합니다." });
        return;
      }
      setFormData({ ...formData, file });
      setErrors({ ...errors, file: "" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "이름을 입력해주세요.";
    if (!formData.email.trim()) newErrors.email = "이메일을 입력해주세요.";
    if (!formData.file) newErrors.file = "사진을 업로드해주세요.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Form submitted:", formData);
    // Navigate to thanks page
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#8B4513" }}>
            ROOMATCH
          </h1>
          <p className="text-muted-foreground">1인 가구 맞춤 인테리어 매칭 서비스</p>
        </div>

        <Card className="mb-6 border-l-4" style={{ borderLeftColor: "#D2691E" }}>
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Camera className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: "#D2691E" }} />
              <div>
                <h3 className="font-semibold mb-2">📸 필수 촬영 가이드</h3>
                <p className="text-sm text-muted-foreground">
                  정면 1장, 코너 1장, 창문 측면 1장, 방문 폭(예: 80cm) 사진을 올려주세요.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>인테리어 매칭 신청</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">이름 *</Label>
                <Input
                  id="name"
                  data-testid="input-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">이메일 *</Label>
                <Input
                  id="email"
                  type="email"
                  data-testid="input-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="memo">메모 (방 크기, 원하는 스타일 등)</Label>
                <Textarea
                  id="memo"
                  data-testid="input-memo"
                  value={formData.memo}
                  onChange={(e) => setFormData({ ...formData, memo: e.target.value })}
                  rows={4}
                  placeholder="예: 6평, 모던한 스타일 선호"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="file">사진 업로드 (JPG/PNG, 10MB 이하) *</Label>
                <div className="relative">
                  <Input
                    id="file"
                    type="file"
                    data-testid="input-file"
                    accept=".jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className={errors.file ? "border-destructive" : ""}
                  />
                  <Upload className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                </div>
                {formData.file && (
                  <p className="text-sm text-muted-foreground">
                    선택된 파일: {formData.file.name} ({(formData.file.size / 1024 / 1024).toFixed(2)}MB)
                  </p>
                )}
                {errors.file && (
                  <p className="text-sm text-destructive">{errors.file}</p>
                )}
              </div>

              <Button
                type="submit"
                data-testid="button-submit"
                className="w-full"
                style={{ backgroundColor: "#D2691E" }}
              >
                신청하기
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
