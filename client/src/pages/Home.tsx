import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Mail, Phone, BookOpen, Users, Award, Zap } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const [activeImageTab, setActiveImageTab] = useState(0);

  const militaryImages = [
    {
      url: "https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/Kopi1OS2yaQe8DsKanA4Hi-img-1_1771877573000_na1fn_bWlsaXRhci1leGVyY2l0by1tdWxoZXI.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94L0tvcGkxT1MyeWFRZThEc0thbkE0SGktaW1nLTFfMTc3MTg3NzU3MzAwMF9uYTFmbl9iV2xzYVhSaGNpMWxlR1Z5WTJsMGJ5MXRkV3hvWlhJLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=W-zAewerM5CI6bG6bRarlsUg1SWyliLXvbkzrel1AdjsmyfcSZELdV7kj9yxloqbWxrHciSnYzMp58cCb4YWhPF2C0R2Qv6Sewd4iNzANGgj18xTYjAmuW7NUaE-kgIWIQVEkIn3xVn5AIDuZfYyfJz6lrqBENVbjtlAGdnI~~ihCG3mZoGp2YmOWlHH9qv3jUKGICm9xLo0jc2oX9AZXzeLJuGJ9f3XWTR35tpa-XejpK6E6KJuegiHciE4iNzCTbKdIaKnRvIOXWsXGHUYay3aWBSaF1r8136mKXqC44~bl42bXbiUmFFsh6qCCDFgDOzgwPQ26CaC9SLh-6XrfQ__",
      name: "Exército Brasileiro",
      title: "Soldada Mulher"
    },
    {
      url: "https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/Kopi1OS2yaQe8DsKanA4Hi-img-2_1771877572000_na1fn_bWlsaXRhci1tYXJpbmhhLWpvdmVt.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94L0tvcGkxT1MyeWFRZThEc0thbkE0SGktaW1nLTJfMTc3MTg3NzU3MjAwMF9uYTFmbl9iV2xzYVhSaGNpMXRZWEpwYm1oaExXcHZkbVZ0LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=SHmQTmaYYDXfbDZFeDdmjvu8xuVs52qBTgf5ILSamtUAT0dprD6TAYu9KXuoA0~i9cvjsId4EzbxvFtSe3cPPIvPNNzFBqgQy1MrPS1s01MqBAhNuOgUrkGfx9oGrVTakbdXwZU3zj1kd4RZX1qj95TjKoiQ0LemqGh6czvT0WiHuecwb0Y43R5btoXC~pY9kyOU1Mi0Z4Pwz8ZvuM9gztA05lY~mu99use1TcyXr9-fQbC2vnJEkQM35ZcwDhZ5pNe~05DH6FP~9YM2dvbD-~~X-~ctT3qYVUWpRI2MGPaXExCQXyXOf1jPN~xZpICk8y0PvIUt1FvvNkWI2vophw__",
      name: "Marinha do Brasil",
      title: "Marinheiro Jovem"
    },
    {
      url: "https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/Kopi1OS2yaQe8DsKanA4Hi-img-3_1771877573000_na1fn_bWlsaXRhci1hZXJvbmF1dGljYS1qb3ZlbQ.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94L0tvcGkxT1MyeWFRZThEc0thbkE0SGktaW1nLTNfMTc3MTg3NzU3MzAwMF9uYTFmbl9iV2xzYVhSaGNpMWhaWEp2Ym1GMWRHbGpZUzFxYjNabGJRLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=WtAWv8N1KvWY8FBe08LPGkmh7pxCLHlsmMOxzKsxXCIU4Xql7xqsg3APjM7hqGBcO7E1Tmg3BstZm6Wwj61Y5o~JWKTA9K5UmdkIjIwdOlmkApCj4yUevBGnrpY3AQCQb067oe8KHsHZTqrnxtbdyQCjdoliQpLFKWa0Sp6N7VSjgnS8Dk-xqdeMa-9JcbvJkHTMi5dCzvlaEHYh30xc1tECOBY1DGmB1ZXjHYtQUYrxDfQrauo3756rNec6eCmI-JEvT421br~pQusyxUCkU1L~pdN0m2ec1jMqSXvy2vJgoT4Y8aBLk8SOQ~tR9HdkNMExLMFkl2cFsSu9QLmOYQ__",
      name: "Força Aérea Brasileira",
      title: "Piloto Jovem"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">📚 Portal Educacional</div>
          <div className="flex gap-4">
            <Button
              variant="ghost"
              className="text-primary-foreground hover:bg-primary/90"
              onClick={() => setLocation("/login")}
            >
              Login
            </Button>
            <Button
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={() => setLocation("/register")}
            >
              Cadastro
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Student Image */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Bem-vindo ao Seu Portal de Aprendizado
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Acesse materiais de estudo, provas, simulados e muito mais em um único lugar.
              </p>
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
                onClick={() => setLocation("/register")}
              >
                Acessar Materiais
              </Button>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/6ZLP9fS4ApZNxjswxiqbje-img-1_1771876846000_na1fn_ZXN0dWRhbnRlcy1lc3R1ZGFuZG8.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94LzZaTFA5ZlM0QXBaTnhqc3d4aXFiamUtaW1nLTFfMTc3MTg3Njg0NjAwMF9uYTFmbl9aWE4wZFdSaGJuUmxjeTFsYzNSMVpHRnVaRzguanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Cr1B9TkM4f6xKD0KB~tXEF9ZJv6MqXE0KR23xTxBORh65tKHL-drAEQORjPLsIFuv2OWf5uXi4stDstQgb0F4~sPGVtuYeidvhptvGWc9MRhgxywcrUJYydHfYCZ45w7FymU6-i1ImYQfU08UR87vVL-7k1kd3CbPzYDZorp8G5~V6l5796XGwd3~QY~wdTIowahhv9dCsNxAXSTVriIjZWCSG~fsBnS-VsRye4ktwJ9uvPjpH7GbzggMAH5Yi~3BpaTtnKh5FxBFtFwng0izamFzdTXlzksxZmpXxRMUyqXW3Ijq~u6Nb90Hh1hEU2ohKllKFt43RUkos6Df-RDwQ__"
                alt="Alunos estudando"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Sobre Este Portal
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 mb-6">
              Este é um espaço dedicado ao aprendizado contínuo e organizado. Aqui você encontra
              todos os materiais de estudo, provas e simulados preparados especialmente para você.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Nosso objetivo é facilitar seu acesso aos recursos educacionais, mantendo tudo
              organizado por disciplinas e tópicos para melhor compreensão do conteúdo.
            </p>
          </div>
        </div>
      </section>

      {/* Disciplines Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Disciplinas Disponíveis
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Matemática", icon: "🔢", color: "bg-blue-100" },
              { name: "Português", icon: "📖", color: "bg-green-100" },
              { name: "Simulados", icon: "✏️", color: "bg-yellow-100" },
              { name: "Provas", icon: "📝", color: "bg-purple-100" },
            ].map((discipline) => (
              <Card key={discipline.name} className="p-6 text-center hover:shadow-lg transition">
                <div className={`${discipline.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4 text-3xl`}>
                  {discipline.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {discipline.name}
                </h3>
                <p className="text-gray-600">
                  Materiais completos e organizados
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Military Forces Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Preparação para Carreira Militar
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {militaryImages.map((military, idx) => (
              <Card 
                key={idx}
                className={`overflow-hidden cursor-pointer transition transform hover:scale-105 ${
                  activeImageTab === idx ? "ring-4 ring-secondary" : ""
                }`}
                onClick={() => setActiveImageTab(idx)}
              >
                <img 
                  src={military.url}
                  alt={military.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-white">
                  <h3 className="font-bold text-primary">{military.name}</h3>
                  <p className="text-sm text-gray-600">{military.title}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Prepare-se para uma carreira de excelência nas Forças Armadas Brasileiras. 
              Nossos materiais cobrem conteúdos essenciais para concursos militares e formação profissional.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Por Que Usar Este Portal?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="w-12 h-12 text-primary" />,
                title: "Materiais Organizados",
                description: "Todos os conteúdos organizados por disciplina e tópico para fácil acesso",
              },
              {
                icon: <Zap className="w-12 h-12 text-primary" />,
                title: "Acesso Rápido",
                description: "Baixe PDFs e materiais de estudo em um único clique",
              },
              {
                icon: <Award className="w-12 h-12 text-primary" />,
                title: "Qualidade Garantida",
                description: "Conteúdo preparado com cuidado e atenção ao detalhe",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-8 text-center hover:shadow-lg transition">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Conecte-se Conosco
          </h2>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href="#"
              className="bg-primary text-primary-foreground p-4 rounded-lg hover:shadow-lg transition transform hover:scale-110"
              title="Instagram"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
              </svg>
            </a>
            <a
              href="#"
              className="bg-primary text-primary-foreground p-4 rounded-lg hover:shadow-lg transition transform hover:scale-110"
              title="YouTube"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="#"
              className="bg-primary text-primary-foreground p-4 rounded-lg hover:shadow-lg transition transform hover:scale-110"
              title="WhatsApp"
            >
              <Phone className="w-8 h-8" />
            </a>
            <a
              href="#"
              className="bg-primary text-primary-foreground p-4 rounded-lg hover:shadow-lg transition transform hover:scale-110"
              title="Telegram"
            >
              <Mail className="w-8 h-8" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Pronto para começar?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Cadastre-se agora e tenha acesso a todos os materiais de estudo
          </p>
          <Button
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
            onClick={() => setLocation("/register")}
          >
            Cadastre-se Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Portal Educacional do Professor. Todos os direitos reservados.</p>
          <p className="text-sm mt-2">Desenvolvido com dedicação ao aprendizado</p>
        </div>
      </footer>
    </div>
  );
}
