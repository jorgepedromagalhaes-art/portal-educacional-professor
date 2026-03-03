import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Download, LogOut, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";

const CATEGORIES = ["Todos", "Matemática", "Português", "Simulados", "Provas", "Física"];

export default function StudentDashboard() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch materials from API
  const { data: materials, isLoading } = trpc.professor.getMaterials.useQuery();
  const { data: categories } = trpc.professor.getCategories.useQuery();

  // Filter materials
  const filteredMaterials = (materials || []).filter((material: any) => {
    const categoryName = categories?.find(c => c.id === material.categoryId)?.name || "";
    const matchesCategory =
      selectedCategory === "Todos" || categoryName === selectedCategory;
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (material.description || "").toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLogout = async () => {
    try {
      await trpc.auth.logout.useMutation().mutateAsync();
    } catch (error) {
      console.error("Logout error:", error);
    }
    setLocation("/");
  };

  const handleDownload = (material: any) => {
    if (material.fileUrl) {
      // Open the file in a new window or download it
      const link = document.createElement("a");
      link.href = material.fileUrl;
      link.download = material.fileName || "material.pdf";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      console.error("Arquivo não disponível para download", material);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-sky-600 to-sky-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">📚 Portal Educacional</h1>
            <p className="text-sky-100">Bem-vindo, Aluno!</p>
          </div>
          <Button
            variant="ghost"
            className="text-white hover:bg-sky-700"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sair
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Greeting Card */}
        <Card className="bg-gradient-to-r from-sky-100 to-blue-100 border-sky-200 p-8 mb-12">
          <h2 className="text-2xl font-bold text-sky-900 mb-2">
            Bem-vindo de volta!
          </h2>
          <p className="text-sky-800">
            Confira os novos materiais de estudo disponibilizados pelo seu professor.
          </p>
        </Card>

        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-4 flex-col md:flex-row">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Pesquisar materiais..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
            <div className="flex gap-2 items-center">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Filtrar:</span>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`${
                  selectedCategory === category
                    ? "bg-sky-600 text-white"
                    : "border-sky-600 text-sky-600 hover:bg-sky-50"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Materials Grid */}
        <div className="space-y-4">
          {isLoading ? (
            <Card className="p-12 text-center">
              <p className="text-gray-600 text-lg">Carregando materiais...</p>
            </Card>
          ) : filteredMaterials.length > 0 ? (
            filteredMaterials.map((material: any) => {
              const categoryName = categories?.find(c => c.id === material.categoryId)?.name || "Sem categoria";
              return (
                <Card key={material.id} className="p-6 hover:shadow-lg transition">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="inline-block px-3 py-1 bg-sky-100 text-sky-800 text-xs font-semibold rounded-full">
                          {categoryName}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(material.publishedAt).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {material.title}
                      </h3>
                      <p className="text-gray-600 mb-3">{material.description}</p>
                      <p className="text-xs text-gray-500">
                        Tamanho: {material.fileSize ? (material.fileSize / 1024 / 1024).toFixed(1) : "0"} MB
                      </p>
                    </div>
                    {material.fileUrl ? (
                      <Button
                        className="bg-sky-600 text-white hover:bg-sky-700 whitespace-nowrap"
                        onClick={() => handleDownload(material)}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    ) : (
                      <Button
                        className="bg-gray-400 text-white cursor-not-allowed whitespace-nowrap"
                        disabled
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Indisponível
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })
          ) : (
            <Card className="p-12 text-center">
              <p className="text-gray-600 text-lg">
                Nenhum material encontrado. Tente ajustar seus filtros.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
