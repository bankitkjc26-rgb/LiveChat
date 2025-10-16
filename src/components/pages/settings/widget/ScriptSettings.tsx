"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Check, Code, ExternalLink } from "lucide-react";
import { WIDGET_TRACKING_SCRIPT_URL } from "@/lib/constants/config";

export function ScriptSettings() {
  const [copied, setCopied] = useState(false);

  // Script URL - có thể lấy từ environment hoặc config
  const scriptUrl = WIDGET_TRACKING_SCRIPT_URL;
  const scriptTag = `<script src="${scriptUrl}"></script>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptTag);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Không thể copy:", err);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="h-5 w-5" />
          Script tích hợp Widget
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Thông tin về script */}
        <div className="rounded-lg bg-blue-50 p-4 text-sm text-gray-700">
          <p className="mb-2 font-medium">Hướng dẫn tích hợp:</p>
          <ol className="ml-2 list-inside list-decimal space-y-1">
            <li>Copy đoạn script bên dưới</li>
            <li>
              Dán vào thẻ <code className="rounded bg-gray-200 px-1">&lt;head&gt;</code> của website
            </li>
            <li>Widget sẽ tự động hiển thị trên website</li>
          </ol>
        </div>

        {/* Script URL */}
        <div className="space-y-3">
          <Label htmlFor="script-url">URL Script</Label>
          <div className="flex gap-2">
            <Input id="script-url" value={scriptUrl} readOnly className="flex-1" />
            <Button variant="outline" size="sm" onClick={() => window.open(scriptUrl, "_blank")} className="px-3">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Script tag */}
        <div className="space-y-3">
          <Label htmlFor="script-tag">Đoạn script tích hợp</Label>
          <div className="relative">
            <div className="rounded-lg border bg-gray-50 p-4 font-mono text-sm">
              <code className="text-gray-800">{scriptTag}</code>
            </div>
            <Button onClick={handleCopy} variant="outline" size="sm" className="absolute top-2 right-2">
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4 text-green-600" />
                  Đã copy!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Preview script */}
        <div className="space-y-3">
          <Label>Xem trước HTML</Label>
          <div className="rounded-lg border bg-gray-50 p-4">
            <div className="font-mono text-sm text-gray-600">
              <div className="text-gray-500">&lt;head&gt;</div>
              <div className="ml-4 text-gray-800">{scriptTag}</div>
              <div className="text-gray-500">&lt;/head&gt;</div>
            </div>
          </div>
        </div>

        {/* Lưu ý */}
        <div className="rounded-lg bg-amber-50 p-4 text-sm text-gray-700">
          <p className="mb-2 font-medium">Lưu ý quan trọng:</p>
          <ul className="ml-2 list-inside list-disc space-y-1">
            <li>
              Đảm bảo script được đặt trong thẻ <code className="rounded bg-gray-200 px-1">&lt;head&gt;</code>
            </li>
            <li>Script sẽ tự động load widget với cấu hình đã lưu</li>
            <li>Widget sẽ hiển thị theo cài đặt màu sắc và vị trí đã cấu hình</li>
            <li>Nếu có lỗi, kiểm tra console của trình duyệt</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
