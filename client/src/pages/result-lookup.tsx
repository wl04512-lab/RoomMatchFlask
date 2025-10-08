import { useState } from "react";
import { Search, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type ResultStatus = "invalid" | "pending" | "complete" | null;

export default function ResultLookup() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<ResultStatus>(null);
  
  // Mock result data
  const mockResult = {
    code: "R20251008-542",
    status: "완료",
    updateDate: "2025-10-10",
    resultImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
  };

  const handleSearch = () => {
    const trimmedCode = code.trim().toUpperCase();
    
    if (trimmedCode === mockResult.code) {
      setStatus("complete");
    } else if (trimmedCode.startsWith("R")) {
      setStatus("pending");
    } else {
      setStatus("invalid");
    }
    console.log("Searching for code:", trimmedCode);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#8B4513" }}>
            결과 조회
          </h1>
          <p className="text-muted-foreground">조회 코드를 입력하여 인테리어 결과를 확인하세요</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>조회 코드 입력</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">조회 코드</Label>
                <div className="flex gap-2">
                  <Input
                    id="code"
                    data-testid="input-code"
                    placeholder="예: R20251008-542"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="font-mono"
                  />
                  <Button
                    onClick={handleSearch}
                    data-testid="button-search"
                    style={{ backgroundColor: "#D2691E" }}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    조회
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {status === "invalid" && (
          <Card className="border-destructive" data-testid="status-invalid">
            <CardContent className="pt-6">
              <p className="text-center text-destructive">
                잘못된 코드입니다. 다시 입력해주세요.
              </p>
            </CardContent>
          </Card>
        )}

        {status === "pending" && (
          <Card data-testid="status-pending">
            <CardContent className="pt-6">
              <div className="text-center">
                <Badge className="mb-4" style={{ backgroundColor: "#E07B39" }}>
                  작업중
                </Badge>
                <p className="text-muted-foreground">
                  결과가 아직 준비 중입니다. 조금만 기다려주세요!
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {status === "complete" && (
          <Card data-testid="status-complete">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>인테리어 결과</CardTitle>
                <Badge style={{ backgroundColor: "#22C55E" }}>완료</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <img
                src={mockResult.resultImage}
                alt="인테리어 결과"
                className="w-full rounded-lg"
                data-testid="img-result"
              />
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  업데이트: {mockResult.updateDate}
                </p>
                <Button variant="outline" data-testid="button-inquiry">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  문의하기
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
