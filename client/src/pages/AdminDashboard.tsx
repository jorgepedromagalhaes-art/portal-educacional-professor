"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, FileText, Settings, LogOut, Plus, Trash2, Edit2, AlertCircle, Download } from "lucide-react";
import { trpc } from "@/lib/trpc";

const CATEGORIES = [
  "Matemática",
  "Português",
  "Simulados",
  "Provas",
  "Física",
];

const MOCK_STUDENTS = [
  { id: 1, name: "João Silva", email: "joao@email.com", status: "approved" },
  { id: 2, name: "Maria Santos", email: "maria@email.com", status: "approved" },
  { id: 3, name: "Pedro Oliveira", email: "pedro@email.com", status: "pending" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "materials" | "students" | "settings">("dashboard");
  const [showNewMaterialModal, setShowNewMaterialModal] = useState(false);
  const [newMaterial, setNewMaterial] = useState({
    title: "",
    description: "",
    categoryId: 0,
    file: null as File | null,
  });
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [uploadMessage, setUploadMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [professorInfo, setProfessorInfo] = useState({
    name: "Jorge Pedro Martingil Magalhães",
    bio: "",
    instagram: "",
    youtube: "",
    whatsapp: "",
    telegram: "",
    tiktok: "",
    kwai: "",
    blog: "",
  });

  // tRPC queries and mutations
  const utils = trpc.useUtils();
  const { data: profile } = trpc.professor.getProfile.useQuery();
  const { data: materials } = trpc.professor.getMaterials.useQuery();
  const { data: categories } = trpc.professor.getCategories.useQuery();

  const updateProfileMutation = trpc.professor.updateProfile.useMutation({
    onSuccess: () => {
      setUploadMessage("✓ Configurações salvas com sucesso!");
    },
    onError: (error) => {
      setUploadMessage(`✗ Erro ao salvar: ${error.message}`);
    },
  });

  const createMaterialMutation = trpc.professor.createMaterial.useMutation({
    onSuccess: () => {
      setUploadMessage("✓ Material adicionado com sucesso!");
      setShowNewMaterialModal(false);
      setNewMaterial({ title: "", description: "", categoryId: 0, file: null });
      setSelectedCategory(0);
      utils.professor.getMaterials.invalidate();
    },
    onError: (error) => {
      setUploadMessage(`✗ Erro ao adicionar material: ${error.message}`);
    },
  });

  const deleteMaterialMutation = trpc.professor.deleteMaterial.useMutation({
    onSuccess: () => {
      setUploadMessage("✓ Material deletado com sucesso!");
      utils.professor.getMaterials.invalidate();
    },
    onError: (error) => {
      setUploadMessage(`✗ Erro ao deletar material: ${error.message}`);
    },
  });

  // Load profile data when component mounts
  useEffect(() => {
    if (profile) {
      setProfessorInfo({
        name: "Jorge Pedro Martingil Magalhães",
        bio: profile.bio || "",
        instagram: profile.instagramUrl || "",
        youtube: profile.youtubeUrl || "",
        whatsapp: profile.whatsappUrl || "",
        telegram: profile.telegramUrl || "",
        tiktok: profile.tiktokUrl || "",
        kwai: profile.kwaiUrl || "",
        blog: profile.blogUrl || "",
      });
    }
  }, [profile]);

  const handleLogout = async () => {
    try {
      await trpc.auth.logout.useMutation().mutateAsync();
    } catch (error) {
      console.error("Logout error:", error);
    }
    window.location.href = "/";
  };

  const handleAddMaterial = async () => {
    if (!newMaterial.title || !selectedCategory || !newMaterial.file) {
      setUploadMessage("✗ Preencha todos os campos obrigatórios");
      return;
    }

    setIsUploading(true);
    try {
      const arrayBuffer = await newMaterial.file.arrayBuffer();
      await createMaterialMutation.mutateAsync({
        title: newMaterial.title,
        description: newMaterial.description,
        categoryId: selectedCategory,
        fileBuffer: new Uint8Array(arrayBuffer),
        fileName: newMaterial.file.name,
        fileSize: newMaterial.file.size,
      });
    } catch (error) {
      console.error("Error uploading material:", error);
      setUploadMessage(`✗ Erro ao adicionar material: ${error instanceof Error ? error.message : "Erro desconhecido"}`);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      await updateProfileMutation.mutateAsync({
        name: professorInfo.name,
        bio: professorInfo.bio,
        instagramUrl: professorInfo.instagram,
        youtubeUrl: professorInfo.youtube,
        whatsappUrl: professorInfo.whatsapp,
        telegramUrl: professorInfo.telegram,
        tiktokUrl: professorInfo.tiktok,
        kwaiUrl: professorInfo.kwai,
        blogUrl: professorInfo.blog,
      });
    } catch (error) {
      console.error("Error saving settings:", error);
      setUploadMessage(`✗ Erro ao salvar configurações: ${error instanceof Error ? error.message : "Erro desconhecido"}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteMaterial = async (id: number) => {
    try {
      await deleteMaterialMutation.mutateAsync({ id });
    } catch (error) {
      console.error("Error deleting material:", error);
    }
  };

  const handleDownloadMaterial = (material: any) => {
    window.alert("Clicou em download: " + material.title);
    console.log("Download material:", material);
    if (!material.fileUrl) {
      console.error("No fileUrl for material:", material);
      alert("Arquivo não disponível para download");
      return;
    }
    try {
      const link = document.createElement("a");
      link.href = material.fileUrl;
      link.download = material.title + ".pdf";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
    } catch (error) {
      console.error("Download error:", error);
      alert("Erro ao baixar arquivo");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-sky-600 to-sky-700 text-white py-4 px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Painel Administrativo</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm">Bem-vindo, {professorInfo.name.split(" ")[0]}!</span>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-sky-600"
            >
              <LogOut size={18} className="mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex gap-4 px-6">
          <Button
            onClick={() => setActiveTab("dashboard")}
            variant={activeTab === "dashboard" ? "default" : "ghost"}
            className={activeTab === "dashboard" ? "bg-sky-600 text-white" : ""}
          >
            Dashboard
          </Button>
          <Button
            onClick={() => setActiveTab("materials")}
            variant={activeTab === "materials" ? "default" : "ghost"}
            className={activeTab === "materials" ? "bg-sky-600 text-white" : ""}
          >
            Materiais
          </Button>
          <Button
            onClick={() => setActiveTab("students")}
            variant={activeTab === "students" ? "default" : "ghost"}
            className={activeTab === "students" ? "bg-sky-600 text-white" : ""}
          >
            Alunos
          </Button>
          <Button
            onClick={() => setActiveTab("settings")}
            variant={activeTab === "settings" ? "default" : "ghost"}
            className={activeTab === "settings" ? "bg-sky-600 text-white" : ""}
          >
            Configurações
          </Button>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-6 border-l-4 border-l-blue-500">
                <p className="text-gray-600">Total de Alunos</p>
                <p className="text-3xl font-bold text-blue-600">3</p>
              </Card>
              <Card className="p-6 border-l-4 border-l-green-500">
                <p className="text-gray-600">Alunos Aprovados</p>
                <p className="text-3xl font-bold text-green-600">2</p>
              </Card>
              <Card className="p-6 border-l-4 border-l-orange-500">
                <p className="text-gray-600">Materiais Publicados</p>
                <p className="text-3xl font-bold text-orange-600">{materials?.length || 0}</p>
              </Card>
              <Card className="p-6 border-l-4 border-l-purple-500">
                <p className="text-gray-600">Notificações Enviadas</p>
                <p className="text-3xl font-bold text-purple-600">12</p>
              </Card>
            </div>
          </div>
        )}

        {/* Materials Tab */}
        {activeTab === "materials" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Materiais</h2>
              <Button
                onClick={() => {
                  console.log('Clicou em Novo Material');
                  setShowNewMaterialModal(true);
                }}
                className="bg-sky-600 hover:bg-sky-700"
              >
                <Plus size={18} className="mr-2" />
                Novo Material
              </Button>
            </div>

            {uploadMessage && (
              <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded text-blue-800">
                {uploadMessage}
              </div>
            )}

            {materials && materials.length > 0 ? (
              <div className="space-y-4">
                {materials.map((material: any) => (
                  <Card key={material.id} className="p-6 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">{material.title}</h3>
                      <p className="text-sm text-gray-600">
                        Tamanho: {material.fileSize ? (material.fileSize / 1024 / 1024).toFixed(1) : "0"} MB | Publicado: {new Date(material.publishedAt).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownloadMaterial(material)}
                      >
                        <Download size={18} />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit2 size={18} />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteMaterial(material.id)}
                      >
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">Nenhum material publicado ainda</p>
              </div>
            )}

            {/* New Material Modal */}
            {showNewMaterialModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <Card className="w-full max-w-md p-6">
                  <h3 className="text-xl font-bold mb-4">Adicionar Novo Material</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Título *</label>
                      <input
                        type="text"
                        placeholder="Título do material"
                        value={newMaterial.title}
                        onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
                        className="w-full border border-gray-300 rounded p-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Descrição</label>
                      <textarea
                        placeholder="Descreva o conteúdo do material"
                        value={newMaterial.description}
                        onChange={(e) => setNewMaterial({ ...newMaterial, description: e.target.value })}
                        className="w-full border border-gray-300 rounded p-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Categoria *</label>
                      <select
                        value={selectedCategory || ""}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          console.log('Category selected:', val);
                          setSelectedCategory(val);
                        }}
                        className="w-full border border-gray-300 rounded p-2"
                      >
                        <option value="">Selecione uma categoria</option>
                        {categories?.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Arquivo PDF *</label>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => setNewMaterial({ ...newMaterial, file: e.target.files?.[0] || null })}
                        className="w-full border border-gray-300 rounded p-2"
                      />
                      {newMaterial.file && <p className="text-sm text-green-600 mt-2">✓ {newMaterial.file.name}</p>}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={() => setShowNewMaterialModal(false)}
                        variant="outline"
                        className="flex-1"
                      >
                        Cancelar
                      </Button>
                      <Button
                        onClick={handleAddMaterial}
                        disabled={isUploading}
                        className="flex-1 bg-sky-600 hover:bg-sky-700"
                      >
                        {isUploading ? "Adicionando..." : "Adicionar Material"}
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* Students Tab */}
        {activeTab === "students" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Alunos</h2>
            <div className="space-y-4">
              {MOCK_STUDENTS.map((student) => (
                <Card key={student.id} className="p-6 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold">{student.name}</h3>
                    <p className="text-sm text-gray-600">{student.email}</p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      student.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {student.status === "approved" ? "Aprovado" : "Pendente"}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Configurações</h2>
            <Card className="p-6 max-w-2xl">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome do Professor</label>
                  <input
                    type="text"
                    value={professorInfo.name}
                    onChange={(e) => setProfessorInfo({ ...professorInfo, name: e.target.value })}
                    className="w-full border border-gray-300 rounded p-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Bio/Apresentação</label>
                  <textarea
                    value={professorInfo.bio}
                    onChange={(e) => setProfessorInfo({ ...professorInfo, bio: e.target.value })}
                    placeholder="Descreva-se..."
                    className="w-full border border-gray-300 rounded p-2"
                  />
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-bold mb-4">Redes Sociais e Blog</h3>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Instagram</label>
                    <input
                      type="url"
                      placeholder="https://instagram.com/seu-perfil"
                      value={professorInfo.instagram}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, instagram: e.target.value })}
                      className="w-full border border-gray-300 rounded p-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">YouTube</label>
                    <input
                      type="url"
                      placeholder="https://youtube.com/seu-canal"
                      value={professorInfo.youtube}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, youtube: e.target.value })}
                      className="w-full border border-gray-300 rounded p-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">WhatsApp</label>
                    <input
                      type="url"
                      placeholder="https://wa.me/seu-numero"
                      value={professorInfo.whatsapp}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, whatsapp: e.target.value })}
                      className="w-full border border-gray-300 rounded p-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Telegram</label>
                    <input
                      type="url"
                      placeholder="https://t.me/seu-usuario"
                      value={professorInfo.telegram}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, telegram: e.target.value })}
                      className="w-full border border-gray-300 rounded p-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">TikTok</label>
                    <input
                      type="url"
                      placeholder="https://tiktok.com/@seu-usuario"
                      value={professorInfo.tiktok}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, tiktok: e.target.value })}
                      className="w-full border border-gray-300 rounded p-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Kwai</label>
                    <input
                      type="url"
                      placeholder="https://kwai.com/seu-usuario"
                      value={professorInfo.kwai}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, kwai: e.target.value })}
                      className="w-full border border-gray-300 rounded p-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Blog</label>
                    <input
                      type="url"
                      placeholder="https://seu-blog.com"
                      value={professorInfo.blog}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, blog: e.target.value })}
                      className="w-full border border-gray-300 rounded p-2"
                    />
                  </div>
                </div>

                {uploadMessage && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded text-blue-800">
                    {uploadMessage}
                  </div>
                )}

                <Button
                  onClick={handleSaveSettings}
                  disabled={isSaving}
                  className="w-full bg-sky-600 hover:bg-sky-700"
                >
                  {isSaving ? "Salvando..." : "Salvar Alterações"}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
