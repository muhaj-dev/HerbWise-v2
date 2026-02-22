"use client";
// Client Component: needs form interactivity and mutation handling

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerSchema, type RegisterFormData } from "@/lib/validations/auth";
import { toast } from "sonner";

import { signUp } from "@/app/actions/auth";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const result = await signUp(data);
      if (result?.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Account created! Please check your email for verification.");
      router.push("/login");
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Logo */}
      <div className="text-center space-y-2">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="rounded-lg bg-primary/10 p-2">
            <Leaf className="h-6 w-6 text-primary" />
          </div>
          <span className="text-2xl font-bold text-white">
            Herbal<span className="text-primary">Wisdom</span>
          </span>
        </Link>
        <p className="text-dark-400 text-sm">Create your account</p>
      </div>

      {/* Form */}
      <div className="rounded-lg border border-surface-border bg-surface p-8 space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            id="fullName"
            error={errors.fullName?.message as any}
            {...register("fullName")}
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            id="email"
            error={errors.email?.message as any}
            {...register("email")}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            id="password"
            error={errors.password?.message as any}
            {...register("password")}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            id="confirmPassword"
            error={errors.confirmPassword?.message as any}
            {...register("confirmPassword")}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create Account"}
          </Button>
        </form>
      </div>

      <p className="text-center text-sm text-dark-500">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
}

