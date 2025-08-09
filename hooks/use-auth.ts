"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import {
  apiClient,
  SignInData,
} from "@/lib/api";
import { toast } from "sonner";

export const useAuth = () => {
  const { setUser, setLoading, setError, logout, clearError } = useAuthStore();
  const router = useRouter();

  const redirectByRole = (role: string) => {
    switch (role) {
      case "admin":
        router.push("/admin");
        break;
      case "vendor":
        toast.error("you are not allowed to access this page");
        break;
      case "user":
      default:
        toast.error("you are not allowed to access this page");
        break;
    }
  };

  
  const signInMutation = useMutation({
    mutationFn: (data: SignInData) => apiClient.signIn(data),
    onMutate: () => {
      setLoading(true);
      clearError();
    },
    onSuccess: (response) => {
      // Assuming response contains user and token
      setUser(response.user, response.token, 86400); // Set token to expire in 1 day (86,400 seconds)
      setLoading(false);

      // Redirect to dashboard
      redirectByRole(response.user.role);
    },
    onError: (error: Error) => {
      setError(error.message);
      toast.error(error.message);
    },
  });

  const handleLogout = () => {
    logout();
    localStorage.removeItem("auth-token");
    router.push("/auth/sign-in");
    toast.success("Logged out successfully");
  };

  return {
    signIn: signInMutation.mutate,

    logout: handleLogout,
    isLoading:
      signInMutation.isPending ,
    // Individual loading states for better UX
    isSigningIn: signInMutation.isPending,
  };
};
