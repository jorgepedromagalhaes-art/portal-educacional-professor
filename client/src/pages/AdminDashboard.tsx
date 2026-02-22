import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import {
  LogOut,
  Plus,
  Trash2,
  Edit,
  Users,
  FileText,
  Settings,
  Mail,
  Download,
} from "lucide-react";

interface Student {
  id: number;
  name: string;
  email: string;
  status: "pending" | "approved" | "blocked";
  registeredAt: string;
}

interface Material {
  id: number;
  title: string;
  category: string;
  uploadedAt: string;
  fileSize: number;
}

const MOCK_STUDENTS: Student[] = [
  {
    id: 1,
    name: "Joao Silva",
    email: "joao@email.com",
    status: "approved",
    registeredAt: "2024-02-15",
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria@email.com",
    status: "pending",
    registeredAt: "2024-02-20",
  },
  {
    id: 3,
    name: "Pedro Oliveira",
    email: "pedro@email.com",
    status: "approved",
    registeredAt: "2024-02-18",
  },
];

const MOCK_MATERIALS: Material[] = [
  {
    id: 1,
    title: "Algebra Basica",
    category: "Matematica",
    uploadedAt: "2024-02-20",
    fileSize: 2.5,
  },
  {
    id: 2,
    title: "Literatura Brasileira",
    category: "Portugues",
    uploadedAt: "2024-02-19",
    fileSize: 4.2,
  },
];

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"dashboard" | "materials" | "students" | "settings">(
    "dashboard"
  );
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [materials, setMaterials] = useState(MOCK_MATERIALS);

  const handleLogout = () => {
    setLocation("/");
  };

  const handleApproveStudent = (id: number) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, status: "approved" as const } : s
      )
    );
  };

  const handleBlockStudent = (id: number) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, status: "blocked" as const } : s
      )
    );
  };

  const handleDeleteMaterial = (id: number) => {
    setMaterials(materials.filter((m) => m.id !== id));
  };

  const exportStudents = () => {
    const csv = [
      ["Nome", "Email", "Status", "Data de Cadastro"],
      ...students.map((s) => [s.name, s.email, s.status, s.registeredAt]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alunos.csv";
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Painel Administrativo</h1>
            <p className="text-primary-foreground/80">Gerenciar portal educacional</p>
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

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 flex gap-8">
          {[
            { id: "dashboard", label: "Dashboard", icon: FileText },
            { id: "materials", label: "Materiais", icon: FileText },
            { id: "students", label: "Alunos", icon: Users },
            { id: "settings", label: "Configuracoes", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-4 font-medium border-b-2 transition ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-600 hover:text-primary"
                }`}
              >
                <Icon className="w-4 h-4 inline mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              { label: "Total de Alunos", value: students.length, icon: Users },
              {
                label: "Alunos Aprovados",
                value: students.filter((s) => s.status === "approved").length,
                icon: Users,
              },
              {
                label: "Materiais Publicados",
                value: materials.length,
                icon: FileText,
              },
              { label: "Notificacoes Enviadas", value: 12, icon: Mail },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Card key={idx} className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">{stat.label}</p>
                      <p className="text-3xl font-bold text-primary mt-2">
                        {stat.value}
                      </p>
                    </div>
                    <Icon className="w-12 h-12 text-primary/20" />
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Materials Tab */}
        {activeTab === "materials" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Materiais</h2>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <Plus className="w-4 h-4 mr-2" />
                Novo Material
              </Button>
            </div>

            <div className="space-y-4">
              {materials.map((material) => (
                <Card key={material.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {material.title}
                      </h3>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>Categoria: {material.category}</span>
                        <span>Tamanho: {material.fileSize} MB</span>
                        <span>
                          Publicado:{" "}
                          {new Date(material.uploadedAt).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteMaterial(material.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Students Tab */}
        {activeTab === "students" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Alunos Cadastrados</h2>
              <Button
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                onClick={exportStudents}
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar CSV
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Nome
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Data de Cadastro
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Acoes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-800">{student.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            student.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : student.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {student.status === "approved"
                            ? "Aprovado"
                            : student.status === "pending"
                            ? "Pendente"
                            : "Bloqueado"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(student.registeredAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-6 py-4 text-sm space-x-2">
                        {student.status !== "approved" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-green-600 border-green-200 hover:bg-green-50"
                            onClick={() => handleApproveStudent(student.id)}
                          >
                            Aprovar
                          </Button>
                        )}
                        {student.status !== "blocked" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600 border-red-200 hover:bg-red-50"
                            onClick={() => handleBlockStudent(student.id)}
                          >
                            Bloquear
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Configuracoes</h2>
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Professor
                </label>
                <Input type="text" placeholder="Seu nome" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio/Apresentacao
                </label>
                <textarea
                  placeholder="Descreva-se..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Redes Sociais
                </label>
                <div className="space-y-3">
                  <Input type="text" placeholder="Instagram URL" />
                  <Input type="text" placeholder="YouTube URL" />
                  <Input type="text" placeholder="WhatsApp URL" />
                  <Input type="text" placeholder="Telegram URL" />
                </div>
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Salvar Alteracoes
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
