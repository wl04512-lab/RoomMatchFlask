import { useState, useEffect } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function ThankYouPage() {
  const code = "R20251008-542"; // todo: get from navigation state
  const [fadeIn, setFadeIn] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({
        title: "복사 완료!",
        description: "조회 코드가 클립보드에 복사되었습니다.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8 px-4">
      <div className={`max-w-lg w-full transition-all duration-500 ${fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <div className="mb-6 text-6xl">🎉</div>
            <h1 className="text-2xl font-bold mb-4" style={{ color: "#8B4513" }}>
              신청이 완료되었습니다
            </h1>
            <p className="text-muted-foreground mb-8">
              결과는 2~3일 내 업로드될 예정입니다.
            </p>

            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">조회 코드</p>
              <div className="flex items-center justify-center gap-2">
                <div
                  className="px-6 py-3 rounded-lg font-mono text-xl font-semibold"
                  style={{ backgroundColor: "#FAF3E0", border: "2px solid #D2691E" }}
                  data-testid="text-code"
                >
                  {code}
                </div>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleCopy}
                  data-testid="button-copy"
                  className={copied ? "bg-green-50" : ""}
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                이 코드로 결과를 조회할 수 있습니다
              </p>
            </div>

            <Button
              variant="outline"
              data-testid="button-check-result"
              onClick={() => console.log("Navigate to result page")}
            >
              결과 확인하기
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
