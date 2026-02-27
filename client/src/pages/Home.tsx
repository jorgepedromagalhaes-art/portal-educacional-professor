import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { Instagram, Youtube, MessageCircle, Send, BookOpen, Star } from "lucide-react";
import { useEffect, useState } from "react";

const testimonials = [
  // EsSA (Exército)
  {
    name: "Carlos Alberto Silva",
    force: "EsSA - Exército Brasileiro",
    year: "2024",
    testimonial: "Graças ao Professor Jorge, consegui ser aprovado na EsSA! Suas aulas de Matemática foram fundamentais para meu sucesso. Recomendo muito!",
    image: "👨‍🎓"
  },
  {
    name: "Fernanda Costa Oliveira",
    force: "EsPCEX - Exército Brasileiro",
    year: "2024",
    testimonial: "As aulas de Física do Professor Jorge me prepararam perfeitamente para a EsPCEX. Consegui passar em primeiro lugar na minha turma!",
    image: "👩‍🎓"
  },
  {
    name: "Lucas Martins Pereira",
    force: "EsSA - Exército Brasileiro",
    year: "2023",
    testimonial: "Excelente professor! Sua metodologia de ensino é muito clara e objetiva. Consegui minha aprovação na EsSA graças ao seu dedicado acompanhamento.",
    image: "👨‍🎓"
  },
  // EEAR (Aeronáutica)
  {
    name: "Beatriz Rodrigues Santos",
    force: "EEAR - Força Aérea Brasileira",
    year: "2024",
    testimonial: "Professor Jorge é um excelente educador! Suas aulas de Química foram decisivas para minha aprovação na EEAR. Muito obrigada!",
    image: "👩‍🎓"
  },
  {
    name: "Rafael Gonçalves Lima",
    force: "AFA - Força Aérea Brasileira",
    year: "2023",
    testimonial: "Aprovado na AFA! O Professor Jorge me ajudou a dominar conteúdos difíceis com uma didática incrível. Recomendo para todos!",
    image: "👨‍🎓"
  },
  {
    name: "Amanda Ferreira Alves",
    force: "EEAR - Força Aérea Brasileira",
    year: "2024",
    testimonial: "As aulas de Inglês e Física do Professor Jorge foram essenciais para minha aprovação na EEAR. Muito grato pela paciência e dedicação!",
    image: "👩‍🎓"
  },
  // Marinha
  {
    name: "João Pedro Barbosa",
    force: "Escola Naval - Marinha do Brasil",
    year: "2024",
    testimonial: "Consegui minha aprovação na Escola Naval com o apoio do Professor Jorge. Suas aulas são práticas e muito bem estruturadas. Recomendo!",
    image: "👨‍🎓"
  },
  {
    name: "Mariana Souza Dias",
    force: "EFOMM - Marinha Mercante",
    year: "2023",
    testimonial: "Professor Jorge é dedicado e comprometido com o sucesso de seus alunos. Fui aprovada na EFOMM e devo muito a ele!",
    image: "👩‍🎓"
  },
  {
    name: "Gustavo Mendes Costa",
    force: "Colégio Naval - Marinha do Brasil",
    year: "2024",
    testimonial: "Excelente professor! Sua metodologia e dedicação me ajudaram a passar no Colégio Naval. Muito obrigado por tudo!",
    image: "👨‍🎓"
  }
];

export default function Home() {
  const [professorProfile, setProfessorProfile] = useState<any>(null);

  useEffect(() => {
    // Aqui você pode buscar o perfil do professor da API
    // Por enquanto, usaremos valores padrão
    setProfessorProfile({
      instagram: '#',
      youtube: '#',
      whatsapp: '#',
      telegram: '#',
      tiktok: '#',
      kwai: '#',
      blog: '#'
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-sky-600 to-sky-700 text-white py-4 px-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">📚 Portal Educacional</h1>
          <div className="flex gap-3">
            <a href={getLoginUrl()}>
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-sky-600">
                Login
              </Button>
            </a>
            <a href={getLoginUrl()}>
              <Button className="bg-amber-400 text-sky-900 hover:bg-amber-500">
                Cadastro
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section com Imagem de Alunos */}
      <section className="bg-gradient-to-r from-sky-50 to-blue-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-bold text-sky-900 mb-4">
              Bem-vindo ao Portal Educacional
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Acesse materiais de estudo completos e organizados para sua preparação. 
              Matemática, Português, Simulados, Provas e muito mais!
            </p>
            <a href={getLoginUrl()}>
              <Button className="bg-amber-400 text-sky-900 hover:bg-amber-500 text-lg px-8 py-6 rounded-lg">
                🔓 Acessar Materiais
              </Button>
            </a>
          </div>
          <div>
            <img 
              src="https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/lHHZnaerlOFNGZK5yflziW-img-1_1771878936000_na1fn_ZXN0dWRhbnRlcy1lc3R1ZGFuZG8.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94L2xISFpuYWVybE9GTkdaSzV5Zmx6aVctaW1nLTFfMTc3MTg3ODkzNjAwMF9uYTFmbl9aWE4wZFdSaGJuUmxjeTFsYzNSMVpHRnVaRzguanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QWE95Kju8FNBJqOM2jT1Gf9Al81P5wGZMLvp7wCzM~NDP~rB8j3l1pYGtW3ii1hV3UfVYtQi8F3p6BZK~D~YiMVipK2KePZyKSTRN3ZGrNs6MKdgYaXqPozZ49zFr3e7Xm7M74LSqmiOHXJUFXVZqnslk-TABKuOMeVcAorfljlkuJ8SxxK7bToYeyVd8kVVybAteO5gPSfhOaR5QQmV8-ipCnIgRQyKtrsjqv8uMb3NAzCoJKW-iAGKXuXUoVHj3NvtqOfAp~djvZIwNnkU-jkOu1uqO-5jU1x5h2t1iPDfVwYi5rZR6oeaq4fP7yhZsG5dKJiQx3rEEEDYRyxxAg__"
              alt="Alunos estudando"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Disciplinas */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-sky-900 mb-12">
            Disciplinas Disponíveis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: "📐", name: "Matemática", desc: "Álgebra, Geometria, Cálculo" },
              { icon: "📖", name: "Português", desc: "Literatura, Gramática, Redação" },
              { icon: "🧪", name: "Ciências", desc: "Física, Química, Biologia" },
              { icon: "🌍", name: "Inglês", desc: "Gramática, Conversação, Vocabulário" },
              { icon: "🤖", name: "IA", desc: "Inteligência Artificial" },
            ].map((disciplina) => (
              <div key={disciplina.name} className="bg-sky-50 p-6 rounded-lg border-2 border-sky-200 hover:border-amber-400 transition">
                <div className="text-4xl mb-3">{disciplina.icon}</div>
                <h3 className="font-bold text-sky-900 text-lg mb-2">{disciplina.name}</h3>
                <p className="text-sm text-gray-600">{disciplina.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Preparação para Carreira Militar */}
      <section className="py-16 px-6 bg-gradient-to-r from-sky-100 to-blue-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-sky-900 mb-4">
            Preparação para Carreira Militar
          </h2>
          <p className="text-center text-gray-700 mb-12 text-lg">
            Prepare-se para uma carreira de excelência nas Forças Armadas Brasileiras.
            Nossos materiais cobrem conteúdos essenciais para concursos militares e formação profissional.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Exército Brasileiro",
                subtitle: "EsSA, EsPCEX",
                image: "https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/lHHZnaerlOFNGZK5yflziW-img-2_1771878940000_na1fn_bWlsaXRhci1leGVyY2l0by1tdWxoZXI.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94L2xISFpuYWVybE9GTkdaSzV5Zmx6aVctaW1nLTJfMTc3MTg3ODk0MDAwMF9uYTFmbl9iV2xzYVhSaGNpMWxlR1Z5WTJsMGJ5MXRkV3hvWlhJLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=vnQov3Te8-GwqUupiSYK58nH~kwK0lT3O6MOzqtL-M8JMXU6p4cD0YfPuaMU1yPleRByVMNfKmTIFELOruDBSz2PIzOvlj1~mr2eSZD1lf9-2VkzYyYo0HhykRhPjBWU~PUjRZ1gsTBmluJLmHaVWGgieNPKlMhipEOvSnKUM4U7tzlfrCM6O9sHvO~LDCtZoEa1RklS6sQ5opQUfxEEYu2I58V5G~TsPj0RldLZfWE9j4X1pImTHS6ph9wzOFEY-qvuTsfb9mDX3pLLKD1wKv-lrl~gz26OYxt~FBjTXMHkxU1Y2WGJjijjBLlt5N39wz6izSsX328zUjmR2iZlwA__"
              },
              {
                title: "Marinha do Brasil",
                subtitle: "Aprendizes-Marinheiros, Fuzileiros Navais, Colégio Naval, Escola Naval, EFOMM",
                image: "https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/lHHZnaerlOFNGZK5yflziW-img-3_1771878939000_na1fn_bWlsaXRhci1tYXJpbmhhLWpvdmVt.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94L2xISFpuYWVybE9GTkdaSzV5Zmx6aVctaW1nLTNfMTc3MTg3ODkzOTAwMF9uYTFmbl9iV2xzYVhSaGNpMXRZWEpwYm1oaExXcHZkbVZ0LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=MypYipuG~~XmtLsKfpYd8QxyIeqZleASttX47TQuYK4mnvVP8275XFMHizl6br-~~JFbowuGBsgYp7cHC9eBULN65nVKfQhkJygAfoew1hii3h0ZgFQvVtnJ5lxk-JsAkl0iTye4epEzh4uBMM5Jh4KXfxz-CwrPFDNZxcZfKmZun4swwh06jCZZQOTfROFZ0gQGlOSARyKVmAtJ9jkCv8DJOSOJbd6tV0HUuU77-lDQPJoyxWppluAt-RkVZcE0WSq8Xr5ORju3oLC03obkMQl97-O6g4UTuKuqHJjhGJHJ8ScvEJWxUsWaTsza7ZUexM20A507H-oB7CRvTmW-hA__"
              },
              {
                title: "Força Aérea Brasileira",
                subtitle: "EpCAR, EEAR, AFA",
                image: "https://private-us-east-1.manuscdn.com/sessionFile/48UIyULI884HJlaE79joQY/sandbox/lHHZnaerlOFNGZK5yflziW-img-4_1771878938000_na1fn_bWlsaXRhci1hZXJvbmF1dGljYS1qb3ZlbQ.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNDhVSXlVTEk4ODRISmxhRTc5am9RWS9zYW5kYm94L2xISFpuYWVybE9GTkdaSzV5Zmx6aVctaW1nLTRfMTc3MTg3ODkzODAwMF9uYTFmbl9iV2xzYVhSaGNpMWhaWEp2Ym1GMWRHbGpZUzFxYjNabGJRLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Go6zx2goyb7zWZsRu1Ijox2hETQdnlDOc2sM4KTBQ19Wm-ZFH-IMZbzkwZgmBXUPI~Gbau7uel7kQorPOfI75biG2F8~Ttc65be-0knsCXFkBTHQRzj5jVRx-xu5R1v1Pp6KNvtwOKJgmg6mrQvjD586SzSV2JbJ2s7f4SmNLjyskg7JvwPYA0BkSQ8CEBRkdpWb81d-kA3WXOnR6mw8FrnvC8YjW7vbJUjuUZpxgwcXJ5pWjK9ivzJYqL76uz26Gl~LpjgWCEc4ALrQoHqfgeEfMq1sSMUYDUOOpn-LoN2FNAlmEjTxOtfuOwCUeBc-FR2gBLjklqRhS-GO0NPYAA__"
              },
            ].map((forca) => (
              <div key={forca.title} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition border-2 border-sky-200">
                <img src={forca.image} alt={forca.title} className="w-full h-80 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-sky-900 mb-2">{forca.title}</h3>
                  <p className="text-gray-600 text-sm">{forca.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Redes Sociais */}
      <section className="py-16 px-6 bg-sky-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Conecte-se Conosco</h2>
          <p className="mb-8 text-lg">Siga nossas redes sociais para atualizações e conteúdos extras</p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a href={professorProfile?.instagram || '#'} target="_blank" rel="noopener noreferrer" className="bg-pink-500 hover:bg-pink-600 p-4 rounded-full transition" title="Instagram">
              <Instagram size={32} />
            </a>
            <a href={professorProfile?.youtube || '#'} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 p-4 rounded-full transition" title="YouTube">
              <Youtube size={32} />
            </a>
            <a href={professorProfile?.whatsapp || '#'} target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 p-4 rounded-full transition" title="WhatsApp">
              <MessageCircle size={32} />
            </a>
            <a href={professorProfile?.telegram || '#'} target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 p-4 rounded-full transition" title="Telegram">
              <Send size={32} />
            </a>
            <a href={professorProfile?.tiktok || '#'} target="_blank" rel="noopener noreferrer" className="bg-black hover:bg-gray-800 p-4 rounded-full transition" title="TikTok">
              <img src="/tiktok-logo.png" alt="TikTok" className="w-8 h-8" />
            </a>
            <a href={professorProfile?.kwai || '#'} target="_blank" rel="noopener noreferrer" className="bg-orange-500 hover:bg-orange-600 p-4 rounded-full transition flex items-center justify-center" title="Kwai">
              <img src="/kwai-logo.webp" alt="Kwai" className="w-10 h-10 object-contain" style={{backgroundColor: '#f8f7f7'}} />
            </a>
            <a href={professorProfile?.blog || '#'} target="_blank" rel="noopener noreferrer" className="bg-orange-600 hover:bg-orange-700 p-4 rounded-full transition" title="Blog">
              <BookOpen size={32} />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-sky-900 mb-4 text-center">Depoimentos de Alunos Aprovados</h2>
          <p className="text-gray-600 text-center mb-12 text-lg">Veja o sucesso de nossos alunos nas 3 Forças Armadas</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg p-6 shadow-md hover:shadow-lg transition border-l-4 border-sky-600">
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-4xl">{testimonial.image}</span>
                  <div>
                    <h3 className="font-bold text-sky-900">{testimonial.name}</h3>
                    <p className="text-sm text-sky-700 font-semibold">{testimonial.force}</p>
                    <p className="text-xs text-gray-500">Aprovado em {testimonial.year}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.testimonial}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sky-900 text-white py-8 px-6 mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2024 Portal Educacional. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
