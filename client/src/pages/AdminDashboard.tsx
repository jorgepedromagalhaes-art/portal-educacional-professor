import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, FileText, Settings, LogOut, Plus, Trash2, Edit2 } from "lucide-react";

const CATEGORIES = [
  "Matemática",
  "Português",
  "Simulados",
  "Provas",
  "Física",
  "Química",
  "Biologia",
  "Inglês",
  "Inteligência Artificial",
];

const MOCK_MATERIALS = [
  {
    id: 1,
    title: "Álgebra Básica - Aula 1",
    category: "Matemática",
    date: "20/02/2024",
    size: "2.5 MB",
  },
  {
    id: 2,
    title: "Literatura Brasileira - Modernismo",
    category: "Português",
    date: "19/02/2024",
    size: "4.2 MB",
  },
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
    category: "Matemática",
    file: null as File | null,
  });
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

  const handleLogout = () => {
    window.location.href = "/";
  };

  const handleAddMaterial = () => {
    if (newMaterial.title && newMaterial.category && newMaterial.file) {
      console.log("Material adicionado:", newMaterial);
      setShowNewMaterialModal(false);
      setNewMaterial({ title: "", description: "", category: "Matemática", file: null });
    }
  };

  const handleSaveSettings = () => {
    console.log("Configurações salvas:", professorInfo);
    alert("Configurações salvas com sucesso!");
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
        <div className="max-w-7xl mx-auto flex gap-8 px-6">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`py-4 px-2 font-medium border-b-2 transition ${
              activeTab === "dashboard"
                ? "border-sky-600 text-sky-600"
                : "border-transparent text-gray-600 hover:text-sky-600"
            }`}
          >
            <FileText className="inline mr-2" size={20} />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("materials")}
            className={`py-4 px-2 font-medium border-b-2 transition ${
              activeTab === "materials"
                ? "border-sky-600 text-sky-600"
                : "border-transparent text-gray-600 hover:text-sky-600"
            }`}
          >
            <FileText className="inline mr-2" size={20} />
            Materiais
          </button>
          <button
            onClick={() => setActiveTab("students")}
            className={`py-4 px-2 font-medium border-b-2 transition ${
              activeTab === "students"
                ? "border-sky-600 text-sky-600"
                : "border-transparent text-gray-600 hover:text-sky-600"
            }`}
          >
            <Users className="inline mr-2" size={20} />
            Alunos
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`py-4 px-2 font-medium border-b-2 transition ${
              activeTab === "settings"
                ? "border-sky-600 text-sky-600"
                : "border-transparent text-gray-600 hover:text-sky-600"
            }`}
          >
            <Settings className="inline mr-2" size={20} />
            Configurações
          </button>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="p-6 bg-white border-l-4 border-sky-600">
              <div className="text-gray-600 text-sm mb-2">Total de Alunos</div>
              <div className="text-3xl font-bold text-sky-600">{MOCK_STUDENTS.length}</div>
            </Card>
            <Card className="p-6 bg-white border-l-4 border-green-600">
              <div className="text-gray-600 text-sm mb-2">Alunos Aprovados</div>
              <div className="text-3xl font-bold text-green-600">
                {MOCK_STUDENTS.filter((s) => s.status === "approved").length}
              </div>
            </Card>
            <Card className="p-6 bg-white border-l-4 border-amber-600">
              <div className="text-gray-600 text-sm mb-2">Materiais Publicados</div>
              <div className="text-3xl font-bold text-amber-600">{MOCK_MATERIALS.length}</div>
            </Card>
            <Card className="p-6 bg-white border-l-4 border-purple-600">
              <div className="text-gray-600 text-sm mb-2">Notificações Enviadas</div>
              <div className="text-3xl font-bold text-purple-600">12</div>
            </Card>
          </div>
        )}

        {/* Materials Tab */}
        {activeTab === "materials" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-sky-900">Materiais</h2>
              <Button
                onClick={() => setShowNewMaterialModal(true)}
                className="bg-amber-400 text-sky-900 hover:bg-amber-500"
              >
                <Plus size={20} className="mr-2" />
                Novo Material
              </Button>
            </div>

            {/* Modal Novo Material */}
            {showNewMaterialModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <Card className="bg-white p-8 rounded-lg max-w-md w-full">
                  <h3 className="text-xl font-bold mb-6">Novo Material</h3>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Título do Material *</label>
                    <input
                      type="text"
                      placeholder="Ex: Álgebra Básica - Aula 1"
                      value={newMaterial.title}
                      onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Descrição</label>
                    <textarea
                      placeholder="Descreva o conteúdo do material"
                      value={newMaterial.description}
                      onChange={(e) => setNewMaterial({ ...newMaterial, description: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                      rows={3}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Categoria *</label>
                    <select
                      value={newMaterial.category}
                      onChange={(e) => setNewMaterial({ ...newMaterial, category: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Arquivo PDF *</label>
                    <label className="border-2 border-dashed border-gray-300 rounded p-4 cursor-pointer hover:border-sky-600 block text-center">
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => setNewMaterial({ ...newMaterial, file: e.target.files?.[0] || null })}
                        className="hidden"
                      />
                      Clique para selecionar um arquivo PDF
                    </label>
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
                      className="flex-1 bg-sky-600 hover:bg-sky-700"
                    >
                      Adicionar Material
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {/* Lista de Materiais */}
            <div className="space-y-4">
              {MOCK_MATERIALS.map((material) => (
                <Card key={material.id} className="p-6 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg">{material.title}</h3>
                    <p className="text-sm text-gray-600">
                      Categoria: {material.category} | Tamanho: {material.size} | Publicado: {material.date}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit2 size={18} />
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600">
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Students Tab */}
        {activeTab === "students" && (
          <div>
            <h2 className="text-2xl font-bold text-sky-900 mb-6">Alunos Cadastrados</h2>
            <div className="space-y-4">
              {MOCK_STUDENTS.map((student) => (
                <Card key={student.id} className="p-6 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg">{student.name}</h3>
                    <p className="text-sm text-gray-600">{student.email}</p>
                  </div>
                  <div className="flex gap-2">
                    {student.status === "pending" && (
                      <>
                        <Button className="bg-green-600 hover:bg-green-700 text-white">
                          Aprovar
                        </Button>
                        <Button variant="outline" className="text-red-600">
                          Bloquear
                        </Button>
                      </>
                    )}
                    {student.status === "approved" && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-medium">
                        ✓ Aprovado
                      </span>
                    )}
                  </div>
                </Card>
              ))}
            </div>
            <div className="mt-6">
              <Button className="bg-sky-600 hover:bg-sky-700">
                📊 Exportar CSV
              </Button>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-sky-900 mb-6">Configurações</h2>

            <Card className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Nome do Professor</label>
                <input
                  type="text"
                  value={professorInfo.name}
                  onChange={(e) => setProfessorInfo({ ...professorInfo, name: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio/Apresentação</label>
                <textarea
                  value={professorInfo.bio}
                  onChange={(e) => setProfessorInfo({ ...professorInfo, bio: e.target.value })}
                  placeholder="Descreva-se..."
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  rows={4}
                />
              </div>

              <div className="border-t pt-6">
                <h3 className="font-bold text-lg mb-4">Redes Sociais e Blog</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Instagram</label>
                    <input
                      type="url"
                      placeholder="https://instagram.com/seu-perfil"
                      value={professorInfo.instagram}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, instagram: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">YouTube</label>
                    <input
                      type="url"
                      placeholder="https://youtube.com/seu-canal"
                      value={professorInfo.youtube}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, youtube: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">WhatsApp</label>
                    <input
                      type="url"
                      placeholder="https://wa.me/seu-numero"
                      value={professorInfo.whatsapp}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, whatsapp: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Telegram</label>
                    <input
                      type="url"
                      placeholder="https://t.me/seu-usuario"
                      value={professorInfo.telegram}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, telegram: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">TikTok</label>
                    <input
                      type="url"
                      placeholder="https://tiktok.com/@seu-usuario"
                      value={professorInfo.tiktok}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, tiktok: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Kwai</label>
                    <input
                      type="url"
                      placeholder="https://kwai.com/seu-usuario"
                      value={professorInfo.kwai}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, kwai: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Blog</label>
                    <input
                      type="url"
                      placeholder="https://seu-blog.com"
                      value={professorInfo.blog}
                      onChange={(e) => setProfessorInfo({ ...professorInfo, blog: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleSaveSettings}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white py-2"
              >
                Salvar Alterações
              </Button>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
