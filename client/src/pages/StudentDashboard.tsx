import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Download, LogOut, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Material {
  id: number;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  fileSize: number;
}

const MOCK_MATERIALS: Material[] = [
  {
    id: 1,
    title: "Algebra Basica - Aula 1",
    description: "Introducao aos conceitos fundamentais de algebra",
    category: "Matematica",
    publishedAt: "2024-02-20",
    fileSize: 2.5,
  },
  {
    id: 2,
    title: "Funcoes Quadraticas",
    description: "Estudo completo de funcoes quadraticas e suas aplicacoes",
    category: "Matematica",
    publishedAt: "2024-02-18",
    fileSize: 3.8,
  },
  {
    id: 3,
    title: "Literatura Brasileira - Modernismo",
    description: "Analise dos principais autores do modernismo brasileiro",
    category: "Portugues",
    publishedAt: "2024-02-19",
    fileSize: 4.2,
  },
  {
    id: 4,
    title: "Simulado Completo - Fevereiro",
    description: "Simulado com questoes de todas as disciplinas",
    category: "Simulados",
    publishedAt: "2024-02-15",
    fileSize: 5.1,
  },
  {
    id: 5,
    title: "Prova Bimestral - Matematica",
    description: "Prova do bimestre anterior com gabarito",
    category: "Provas",
    publishedAt: "2024-02-10",
    fileSize: 2.8,
  },
];

const CATEGORIES = ["Todos", "Matematica", "Portugues", "Simulados", "Provas"];

export default function StudentDashboard() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMaterials = MOCK_MATERIALS.filter((material) => {
    const matchesCategory =
      selectedCategory === "Todos" || material.category === selectedCategory;
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Portal Educacional</h1>
            <p className="text-primary-foreground/80">Bem-vindo, Aluno!</p>
          </div>
          <Button
            variant="ghost"
            className="text-primary-foreground hover:bg-primary/90"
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
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 p-8 mb-12">
          <h2 className="text-2xl font-bold text-primary mb-2">
            Bem-vindo de volta!
          </h2>
          <p className="text-gray-700">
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
                    ? "bg-primary text-primary-foreground"
                    : "border-primary text-primary hover:bg-primary/10"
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
          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((material) => (
              <Card key={material.id} className="p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary-foreground text-xs font-semibold rounded-full">
                        {material.category}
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
                      Tamanho: {material.fileSize} MB
                    </p>
                  </div>
                  <Button
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90 whitespace-nowrap"
                    onClick={() => console.log("Download:", material.id)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </Card>
            ))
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
