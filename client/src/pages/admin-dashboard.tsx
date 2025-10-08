import { useState } from "react";
import { Upload, LogOut, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const mockRequests = [
  {
    id: 1,
    createdAt: "2025-10-08",
    name: "김민수",
    email: "minsu@example.com",
    memo: "6평, 모던한 스타일 선호",
    filename: "room1.jpg",
    status: "접수",
    dueDate: "2025-10-12",
    resultFile: null,
    code: "R20251008-123",
  },
  {
    id: 2,
    createdAt: "2025-10-07",
    name: "이지은",
    email: "jieun@example.com",
    memo: "8평, 따뜻한 느낌의 인테리어",
    filename: "room2.jpg",
    status: "작업중",
    dueDate: "2025-10-11",
    resultFile: null,
    code: "R20251007-456",
  },
  {
    id: 3,
    createdAt: "2025-10-06",
    name: "박서준",
    email: "seojun@example.com",
    memo: "10평, 미니멀 스타일",
    filename: "room3.jpg",
    status: "완료",
    dueDate: "2025-10-10",
    resultFile: "result3.jpg",
    code: "R20251006-789",
  },
];

const statusColors = {
  "접수": "bg-gray-500",
  "작업중": "bg-orange-500",
  "완료": "bg-green-500",
};

export default function AdminDashboard() {
  const [requests, setRequests] = useState(mockRequests);
  const { toast } = useToast();

  const handleStatusChange = (id: number, newStatus: string, dueDate?: string) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: newStatus, dueDate: dueDate || req.dueDate } : req
      )
    );
    toast({
      title: "상태 업데이트 완료",
      description: "요청 상태가 업데이트되었습니다.",
    });
    console.log("Status updated for request", id);
  };

  const handleResultUpload = (id: number, file: File) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, resultFile: file.name, status: "완료" } : req
      )
    );
    toast({
      title: "결과 업로드 완료",
      description: `${file.name}이(가) 업로드되었습니다.`,
    });
    console.log("Result uploaded for request", id, file);
  };

  const handleLogout = () => {
    console.log("Logout");
  };

  return (
    <div className="min-h-screen">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold" style={{ color: "#8B4513" }}>
            ROOMATCH 관리자
          </h1>
          <Button variant="outline" onClick={handleLogout} data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="rounded-lg border bg-card overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow style={{ backgroundColor: "#8B4513" }}>
                <TableHead className="text-white">날짜</TableHead>
                <TableHead className="text-white">이름</TableHead>
                <TableHead className="text-white">이메일</TableHead>
                <TableHead className="text-white">메모</TableHead>
                <TableHead className="text-white">사진</TableHead>
                <TableHead className="text-white">상태</TableHead>
                <TableHead className="text-white">예정일</TableHead>
                <TableHead className="text-white">결과</TableHead>
                <TableHead className="text-white">코드</TableHead>
                <TableHead className="text-white">작업</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id} data-testid={`row-request-${request.id}`}>
                  <TableCell className="whitespace-nowrap">{request.createdAt}</TableCell>
                  <TableCell>{request.name}</TableCell>
                  <TableCell>{request.email}</TableCell>
                  <TableCell className="max-w-xs truncate">{request.memo}</TableCell>
                  <TableCell>
                    <a
                      href="#"
                      className="flex items-center gap-1 hover:underline"
                      style={{ color: "#C96F32" }}
                      data-testid={`link-photo-${request.id}`}
                    >
                      <ExternalLink className="w-3 h-3" />
                      {request.filename}
                    </a>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[request.status as keyof typeof statusColors]}>
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="date"
                      value={request.dueDate}
                      onChange={(e) => handleStatusChange(request.id, request.status, e.target.value)}
                      className="w-40"
                      data-testid={`input-duedate-${request.id}`}
                    />
                  </TableCell>
                  <TableCell>
                    {request.resultFile ? (
                      <span className="text-green-600 text-sm">✓ {request.resultFile}</span>
                    ) : (
                      <span className="text-muted-foreground text-sm">미등록</span>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-sm">{request.code}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-2">
                      <div className="relative">
                        <Input
                          type="file"
                          accept=".jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleResultUpload(request.id, file);
                          }}
                          className="opacity-0 absolute inset-0 cursor-pointer"
                          data-testid={`input-upload-${request.id}`}
                        />
                        <Button variant="outline" size="sm" className="w-full pointer-events-none">
                          <Upload className="w-3 h-3 mr-1" />
                          결과 업로드
                        </Button>
                      </div>
                      <Select
                        value={request.status}
                        onValueChange={(value) => handleStatusChange(request.id, value)}
                      >
                        <SelectTrigger className="w-full" data-testid={`select-status-${request.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="접수">접수</SelectItem>
                          <SelectItem value="작업중">작업중</SelectItem>
                          <SelectItem value="완료">완료</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
