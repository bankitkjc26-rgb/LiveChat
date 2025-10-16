"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Loader2, ArrowLeft, Mail, Shield, KeyRound } from "lucide-react";
import Link from "next/link";
import { useForgotPassword, useVerifyOTP, useResetPassword } from "@/lib/queries/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/shared/Logo";

// Schemas cho validation
const emailSchema = z.object({
  email: z.email("Email không hợp lệ").min(1, "Email là bắt buộc"),
});

const otpSchema = z.object({
  otp: z.string().min(6, "Mã OTP phải có 6 ký tự").max(6, "Mã OTP phải có 6 ký tự"),
});

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
    confirmPassword: z.string().min(6, "Xác nhận mật khẩu phải có ít nhất 6 ký tự"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });

type EmailFormData = z.infer<typeof emailSchema>;
type OtpFormData = z.infer<typeof otpSchema>;
type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

type Step = "email" | "otp" | "reset";

export const ForgotPasswordForm = () => {
  const [currentStep, setCurrentStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const router = useRouter();

  // Mutations
  const forgotPasswordMutation = useForgotPassword();
  const verifyOTPMutation = useVerifyOTP();
  const resetPasswordMutation = useResetPassword();

  // Email form
  const emailForm = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  // OTP form
  const otpForm = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });

  // Reset password form
  const resetPasswordForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const handleSendEmail = async (data: EmailFormData) => {
    await forgotPasswordMutation.mutateAsync({ email: data.email });
    setEmail(data.email);
    setCurrentStep("otp");
    toast.success("Mã xác thực đã được gửi đến email của bạn!");
  };

  const handleVerifyOtp = async (data: OtpFormData) => {
    const response = await verifyOTPMutation.mutateAsync({
      email: email,
      otp: data.otp,
    });
    // Lưu token từ response để sử dụng cho reset password
    setResetToken(response.token || "");
    setCurrentStep("reset");
    toast.success("Xác thực OTP thành công!");
  };

  const handleResetPassword = async (data: ResetPasswordFormData) => {
    await resetPasswordMutation.mutateAsync({
      token: resetToken,
      newPassword: data.password,
      confirmPassword: data.confirmPassword,
    });
    toast.success("Đặt lại mật khẩu thành công!");
    router.push("/login");
  };

  const renderStepIndicator = () => {
    const steps = [
      { key: "email", label: "Nhập Email", icon: Mail },
      { key: "otp", label: "Xác thực OTP", icon: Shield },
      { key: "reset", label: "Mật khẩu mới", icon: KeyRound },
    ];

    return (
      <div className="mb-8 flex items-center justify-center space-x-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = step.key === currentStep;
          const isCompleted = steps.findIndex((s) => s.key === currentStep) > index;

          return (
            <div key={step.key} className="flex items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white"
                    : isCompleted
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-gray-300 bg-white text-gray-400"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              {index < steps.length - 1 && (
                <div className={`mx-2 h-0.5 w-8 ${isCompleted ? "bg-green-600" : "bg-gray-300"}`} />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderEmailStep = () => (
    <>
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold">Quên mật khẩu</h2>
        <p className="mt-2 text-gray-600">Nhập email của bạn để nhận mã xác thực</p>
      </div>

      <form onSubmit={emailForm.handleSubmit(handleSendEmail)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Nhập email của bạn"
            {...emailForm.register("email")}
            disabled={forgotPasswordMutation.isPending}
          />
          {emailForm.formState.errors.email && (
            <p className="text-sm text-red-500">{emailForm.formState.errors.email.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={forgotPasswordMutation.isPending}>
          {forgotPasswordMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Đang gửi...
            </>
          ) : (
            "Gửi mã xác thực"
          )}
        </Button>
      </form>
    </>
  );

  const renderOtpStep = () => (
    <>
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold">Xác thực OTP</h2>
        <p className="mt-2 text-gray-600">Nhập mã xác thực đã gửi đến {email}</p>
      </div>

      <form onSubmit={otpForm.handleSubmit(handleVerifyOtp)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="otp">Mã OTP</Label>
          <Input
            id="otp"
            type="text"
            placeholder="Nhập mã 6 số"
            maxLength={6}
            {...otpForm.register("otp")}
            disabled={verifyOTPMutation.isPending}
          />
          {otpForm.formState.errors.otp && (
            <p className="text-sm text-red-500">{otpForm.formState.errors.otp.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={verifyOTPMutation.isPending}>
          {verifyOTPMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Đang xác thực...
            </>
          ) : (
            "Xác thực"
          )}
        </Button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setCurrentStep("email")}
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
          >
            Gửi lại mã
          </button>
        </div>
      </form>
    </>
  );

  const renderResetStep = () => (
    <>
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold">Đặt lại mật khẩu</h2>
        <p className="mt-2 text-gray-600">Nhập mật khẩu mới cho tài khoản của bạn</p>
      </div>

      <form onSubmit={resetPasswordForm.handleSubmit(handleResetPassword)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="password">Mật khẩu mới</Label>
          <Input
            id="password"
            type="password"
            placeholder="Nhập mật khẩu mới"
            {...resetPasswordForm.register("password")}
            disabled={resetPasswordMutation.isPending}
          />
          {resetPasswordForm.formState.errors.password && (
            <p className="text-sm text-red-500">{resetPasswordForm.formState.errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Nhập lại mật khẩu mới"
            {...resetPasswordForm.register("confirmPassword")}
            disabled={resetPasswordMutation.isPending}
          />
          {resetPasswordForm.formState.errors.confirmPassword && (
            <p className="text-sm text-red-500">{resetPasswordForm.formState.errors.confirmPassword.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={resetPasswordMutation.isPending}>
          {resetPasswordMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Đang cập nhật...
            </>
          ) : (
            "Đặt lại mật khẩu"
          )}
        </Button>
      </form>
    </>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-8">
      <Card className="w-full max-w-4xl">
        <div className="flex items-center gap-12 p-10">
          {/* Logo bên trái */}
          <div className="flex flex-1 items-center justify-center">
            <Logo size={256} showText={false} />
          </div>

          {/* Form bên phải */}
          <div className="flex flex-1 items-center justify-center">
            <div className="w-96">
              {renderStepIndicator()}

              {currentStep === "email" && renderEmailStep()}
              {currentStep === "otp" && renderOtpStep()}
              {currentStep === "reset" && renderResetStep()}

              <div className="mt-6 text-center">
                <Link
                  href="/login"
                  className="inline-flex items-center text-sm text-gray-600 hover:text-gray-800 hover:underline"
                >
                  <ArrowLeft className="mr-1 h-4 w-4" />
                  Quay lại đăng nhập
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
