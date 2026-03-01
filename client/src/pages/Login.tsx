import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { AlertCircle, Loader2 } from "lucide-react";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";

export default function Login() {
  const [, setLocation] = useLocation();
  const { data: user, isLoading: authLoading } = trpc.auth.me.useQuery();
  const [error, setError] = useState("");

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && user) {
      // Redirect based on role
      if (user.role === "admin") {
        setLocation("/admin");
      } else {
        setLocation("/dashboard");
      }
    }
  }, [user, authLoading, setLocation]);

  const handleOAuthLogin = () => {
    // Redirect to OAuth login
    window.location.href = getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-sky-900 mb-2">📚 Portal Educacional</h1>
          <p className="text-gray-600">Acesse sua conta para continuar</p>
        </div>

        {/* Login Card */}
        <Card className="p-8 shadow-lg">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3 mb-6">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* OAuth Login Button */}
          <Button
            onClick={handleOAuthLogin}
            disabled={authLoading}
            className="w-full bg-sky-600 text-white hover:bg-sky-700 text-lg py-6 mb-6"
          >
            {authLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Conectando...
              </>
            ) : (
              "Entrar com Manus"
            )}
          </Button>

          {/* Divider */}
          <div className="my-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Novo por aqui?</span>
            </div>
          </div>

          {/* Register Link */}
          <Button
            variant="outline"
            className="w-full border-2 border-sky-600 text-sky-600 hover:bg-sky-50"
            onClick={() => setLocation("/register")}
          >
            Criar Conta
          </Button>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600">
          <p>
            Voltar para{" "}
            <a href="/" className="text-sky-600 hover:underline font-medium">
              página inicial
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
