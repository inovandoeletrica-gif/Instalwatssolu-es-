import { useState, useRef, useEffect } from "react";
import { 
  Bolt, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  ArrowRight, 
  Wrench, 
  FileText, 
  Zap, 
  Menu, 
  X,
  AlertTriangle,
  Flame,
  HelpCircle,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { MapView } from "@/components/Map";

// URLs das imagens que fizemos upload
const LOGO_URL = "/manus-storage/logo_f640456e.png";
const HERO_BG_URL = "/manus-storage/hero_bg_fa82d1d4.jpg";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [budgetForm, setBudgetForm] = useState({
    name: "",
    phone: "",
    serviceType: "",
    description: "",
    location: "Itaquera"
  });
  const mapRef = useRef<google.maps.Map | null>(null);

  const services = [
    {
      id: "residenciais",
      title: "Instalações Residenciais",
      category: "residential",
      description: "Serviços completos para sua casa ou apartamento com máxima segurança.",
      items: [
        "Instalação de tomadas, interruptores e luminárias",
        "Troca de fiação antiga e reforma de quadros elétricos",
        "Instalação e manutenção de chuveiros e torneiras elétricas",
        "Instalação de ar-condicionado e ventiladores de teto",
        "Aumento de carga e novos circuitos"
      ],
      icon: Bolt
    },
    {
      id: "comerciais",
      title: "Serviços Comerciais",
      category: "commercial",
      description: "Manutenção e infraestrutura elétrica para comércios, lojas e escritórios.",
      items: [
        "Montagem e manutenção de quadros de distribuição trifásicos",
        "Infraestrutura de calhas, eletrodutos e perfilados",
        "Projetos de iluminação comercial eficiente (LED)",
        "Instalação de sistemas de no-break e estabilizadores",
        "Laudos técnicos e adequação de normas regulamentadoras"
      ],
      icon: Wrench
    },
    {
      id: "emergenciais",
      title: "Plantão & Emergências",
      category: "emergency",
      description: "Atendimento rápido para solucionar panes e curtos-circuitos perigosos.",
      items: [
        "Localização e correção de curto-circuito",
        "Troca de disjuntores que ficam caindo",
        "Restauração de energia parcial ou total",
        "Resolução de problemas de sobrecarga elétrica",
        "Atendimento emergencial prioritário na Zona Leste"
      ],
      icon: Flame
    }
  ];

  const faqs = [
    {
      q: "Qual é a região de atendimento da InstalWatts?",
      a: "Nossa base fica em Itaquera, mas atendemos toda a Zona Leste de São Paulo (Artur Alvim, Penha, Patriarca, São Miguel Paulista, Guaianases, Cidade Tiradentes, São Mateus, etc.)."
    },
    {
      q: "Vocês emitem laudo técnico ou ART?",
      a: "Sim! Somos profissionais qualificados e emitimos laudos de conformidade técnica de acordo com as normas da ABNT NBR 5410 para residências e comércios."
    },
    {
      q: "O orçamento é gratuito?",
      a: "Sim, para a região de Itaquera e bairros vizinhos na Zona Leste, realizamos a avaliação e o orçamento sem taxa de visita. Fale conosco pelo WhatsApp!"
    },
    {
      q: "O que fazer em caso de cheiro de queimado na tomada?",
      a: "Desligue imediatamente o disjuntor geral no seu quadro de energia e entre em contato conosco imediatamente. Cheiro de queimado indica sobrecarga ou mau contato, que pode iniciar um incêndio."
    }
  ];

  const handleBudgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!budgetForm.name || !budgetForm.phone || !budgetForm.serviceType) {
      toast.error("Por favor, preencha os campos obrigatórios (Nome, Telefone e Tipo de Serviço).");
      return;
    }

    // Criar mensagem para o WhatsApp
    const message = `Olá, gostaria de um orçamento!%0A%0A*Nome:* ${budgetForm.name}%0A*Telefone:* ${budgetForm.phone}%0A*Serviço:* ${budgetForm.serviceType}%0A*Localização:* ${budgetForm.location}%0A*Descrição:* ${budgetForm.description}`;
    const whatsappUrl = `https://wa.me/5511989204571?text=${message}`; // Substituir por número real ou placeholder dinâmico
    
    toast.success("Solicitação enviada com sucesso! Redirecionando para o WhatsApp...");
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 1000);
  };

  const handlePlaceholderClick = (elementName: string) => {
    toast.info(`Obrigado pelo interesse! A seção de ${elementName} está sendo direcionada para nosso atendimento via WhatsApp.`);
    setTimeout(() => {
      window.open("https://wa.me/5511989204571?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20InstalWatts!", "_blank");
    }, 1000);
  };

  // Coordenadas dos bairros da Zona Leste que atendemos
  const serviceAreas = [
    { name: "Itaquera", lat: -23.5505, lng: -46.4663, isBase: true },
    { name: "Artur Alvim", lat: -23.5395, lng: -46.4495 },
    { name: "Guaianases", lat: -23.5598, lng: -46.4298 },
    { name: "Penha", lat: -23.5295, lng: -46.4795 },
    { name: "São Mateus", lat: -23.5698, lng: -46.4098 },
    { name: "São Miguel Paulista", lat: -23.4895, lng: -46.4395 },
    { name: "Cidade Tiradentes", lat: -23.6098, lng: -46.3895 }
  ];

  // Função para inicializar o mapa com marcadores e polígono de cobertura
  const handleMapReady = (map: google.maps.Map) => {
    mapRef.current = map;

    // Criar marcadores para cada bairro
    serviceAreas.forEach((area) => {
      const markerElement = document.createElement("div");
      markerElement.className = `w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
        area.isBase ? "bg-primary shadow-lg shadow-primary/50" : "bg-primary/70"
      } border-2 border-background`;
      markerElement.innerHTML = area.isBase ? "📍" : "✓";

      const marker = new google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: area.lat, lng: area.lng },
        title: area.name,
        content: markerElement,
      });

      // Adicionar info window ao clicar no marcador
      const infoWindow = new google.maps.InfoWindow({
        content: `<div class="p-2 text-sm font-semibold text-foreground">${area.name}${area.isBase ? " (Nossa Base)" : ""}</div>`,
      });

      marker.addListener("click", () => {
        infoWindow.open(map, marker);
      });
    });

    // Desenhar polígono representando a área de cobertura
    const coveragePolygon = new google.maps.Polygon({
      paths: [
        { lat: -23.4795, lng: -46.3895 }, // Canto NE
        { lat: -23.4795, lng: -46.4895 }, // Canto NW
        { lat: -23.6198, lng: -46.4895 }, // Canto SW
        { lat: -23.6198, lng: -46.3895 }, // Canto SE
      ],
      strokeColor: "#FFD700",
      strokeOpacity: 0.7,
      strokeWeight: 2,
      fillColor: "#FFD700",
      fillOpacity: 0.1,
      map,
    });

    // Centralizar mapa na área de cobertura
    const bounds = new google.maps.LatLngBounds();
    serviceAreas.forEach((area) => {
      bounds.extend({ lat: area.lat, lng: area.lng });
    });
    map.fitBounds(bounds, { top: 100, right: 100, bottom: 100, left: 100 });
  };

  const filteredServices = activeTab === "all" 
    ? services 
    : services.filter(s => s.category === activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      
      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="InstalWatts Logo" className="h-14 w-auto object-contain" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#inicio" className="transition-colors hover:text-primary">Início</a>
            <a href="#sobre" className="transition-colors hover:text-primary">Sobre Nós</a>
            <a href="#servicos" className="transition-colors hover:text-primary">Serviços</a>
            <a href="#depoimentos" className="transition-colors hover:text-primary">Diferenciais</a>
            <a href="#faq" className="transition-colors hover:text-primary">Dúvidas</a>
            <a href="#contato" className="transition-colors hover:text-primary">Contato</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a 
              href="https://wa.me/5511989204571?text=Olá!%20Preciso%20de%20um%20eletricista%20em%20Itaquera." 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition-transform active:scale-95">
                <Phone className="h-4 w-4" />
                Chamar no WhatsApp
              </Button>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="flex md:hidden p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border bg-background px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
            <a href="#inicio" className="text-lg font-medium hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>Início</a>
            <a href="#sobre" className="text-lg font-medium hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>Sobre Nós</a>
            <a href="#servicos" className="text-lg font-medium hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>Serviços</a>
            <a href="#depoimentos" className="text-lg font-medium hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>Diferenciais</a>
            <a href="#faq" className="text-lg font-medium hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>Dúvidas</a>
            <a href="#contato" className="text-lg font-medium hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>Contato</a>
            <hr className="border-border my-2" />
            <a 
              href="https://wa.me/5511989204571?text=Olá!%20Preciso%20de%20um%20eletricista%20em%20Itaquera." 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full"
            >
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" />
                Chamar no WhatsApp
              </Button>
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="inicio" className="relative min-h-[85vh] flex items-center py-20 overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_BG_URL} 
            alt="Eletricista InstalWatts" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40 md:to-transparent" />
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold w-fit">
              <MapPin className="h-4 w-4" />
              Eletricista Profissional em Itaquera & Zona Leste
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-none">
              Soluções Elétricas <span className="text-primary text-glow">Seguras e Eficientes</span> para sua Casa ou Empresa.
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl">
              Na <strong>InstalWatts Soluções</strong>, garantimos instalações e manutenções elétricas dentro das normas de segurança (NBR 5410), com atendimento rápido e preço justo na Zona Leste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contato">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base px-8 py-6 shadow-lg shadow-primary/20 transition-transform active:scale-95">
                  Solicitar Orçamento Grátis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <a 
                href="https://wa.me/5511989204571?text=Olá!%20Preciso%20de%20um%20eletricista%20em%20Itaquera." 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10 font-bold text-base px-8 py-6">
                  <Phone className="mr-2 h-5 w-5" />
                  Atendimento 24h
                </Button>
              </a>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/60 max-w-lg">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-primary">100%</span>
                <span className="text-xs text-muted-foreground">Segurança Garantida</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-primary">Rápido</span>
                <span className="text-xs text-muted-foreground">Atendimento na ZL</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-primary">NBR 5410</span>
                <span className="text-xs text-muted-foreground">Serviço Normatizado</span>
              </div>
            </div>
          </div>

          {/* Floating Card Info */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-card/80 backdrop-blur-md border border-border p-8 rounded-xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl">InstalWatts Soluções</h3>
                  <p className="text-xs text-muted-foreground">CNPJ e Cadastro Profissional Ativos</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                "Realizamos desde pequenos reparos residenciais até grandes reformas comerciais. Nosso foco é a segurança da sua família e do seu patrimônio contra curtos-circuitos e incêndios."
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span>Eletricistas qualificados pelo SENAI</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span>Ferramentas de última geração para diagnóstico</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span>Garantia de 90 dias em todos os serviços</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY ALERT BAR */}
      <div className="bg-primary text-primary-foreground py-4 font-semibold">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 animate-pulse shrink-0" />
            <span className="text-center md:text-left text-sm md:text-base">
              Está sem energia ou com disjuntor caindo em Itaquera? Atendimento emergencial rápido na Zona Leste!
            </span>
          </div>
          <a 
            href="https://wa.me/5511989204571?text=Olá!%20Estou%20com%20uma%20emergência%20elétrica%20em%20Itaquera." 
            target="_blank" 
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <Button variant="secondary" className="bg-background text-foreground hover:bg-background/90 font-bold text-sm shadow-md transition-transform active:scale-95">
              Chamar Emergência Agora
            </Button>
          </a>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section id="sobre" className="py-24 bg-muted/30">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto rounded-2xl border border-border bg-card p-4 relative">
              <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-xl -z-10" />
              <div className="w-full h-full rounded-xl bg-muted overflow-hidden flex items-center justify-center border border-border/50">
                {/* Ícone ou ilustração estilizada */}
                <div className="flex flex-col items-center gap-4 p-8 text-center">
                  <Zap className="h-24 w-24 text-primary animate-bounce" />
                  <h4 className="font-display font-bold text-2xl">InstalWatts</h4>
                  <p className="text-sm text-muted-foreground">Sua segurança elétrica é a nossa prioridade número um.</p>
                </div>
              </div>
              {/* Badge Flutuante */}
              <div className="absolute -bottom-6 -right-6 bg-card border border-border p-4 rounded-xl shadow-xl flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Atendimento</p>
                  <p className="text-sm font-bold">Rápido na ZL</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="text-primary font-bold text-sm tracking-wider uppercase">Quem Somos</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              InstalWatts Soluções: Compromisso, Segurança e Confiança.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Fundada para atender a demanda por serviços elétricos de alta qualidade na <strong>Zona Leste de São Paulo</strong>, a InstalWatts Soluções se consolidou como referência em Itaquera pela honestidade, cumprimento de prazos e excelência técnica.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Trabalhamos rigorosamente de acordo com as normas regulamentadoras vigentes, como a <strong>NBR 5410</strong> (Instalações Elétricas de Baixa Tensão) e a <strong>NR 10</strong> (Segurança em Instalações e Serviços em Eletricidade), garantindo que sua casa ou empresa esteja totalmente protegida contra riscos elétricos.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Eletricista Certificado</h4>
                  <p className="text-xs text-muted-foreground">Profissionais com formação técnica completa.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Transparência Total</h4>
                  <p className="text-xs text-muted-foreground">Orçamentos detalhados sem taxas ocultas.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Atendimento Local</h4>
                  <p className="text-xs text-muted-foreground">Foco na Zona Leste para agilizar a chegada.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Materiais de Qualidade</h4>
                  <p className="text-xs text-muted-foreground">Trabalhamos apenas com as melhores marcas do mercado.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="servicos" className="py-24 border-t border-border">
        <div className="container text-center flex flex-col items-center gap-12">
          <div className="flex flex-col gap-4 max-w-2xl">
            <div className="text-primary font-bold text-sm tracking-wider uppercase">Nossos Serviços</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">O Que Fazemos Por Você</h2>
            <p className="text-muted-foreground">
              Oferecemos uma gama completa de serviços elétricos com profissionais altamente qualificados para atender qualquer necessidade.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 p-1 bg-muted rounded-lg border border-border w-fit">
            <button 
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === "all" ? "bg-primary text-primary-foreground" : "hover:text-primary"}`}
              onClick={() => setActiveTab("all")}
            >
              Todos os Serviços
            </button>
            <button 
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === "residential" ? "bg-primary text-primary-foreground" : "hover:text-primary"}`}
              onClick={() => setActiveTab("residential")}
            >
              Residenciais
            </button>
            <button 
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === "commercial" ? "bg-primary text-primary-foreground" : "hover:text-primary"}`}
              onClick={() => setActiveTab("commercial")}
            >
              Comerciais
            </button>
            <button 
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === "emergency" ? "bg-primary text-primary-foreground" : "hover:text-primary"}`}
              onClick={() => setActiveTab("emergency")}
            >
              Emergências
            </button>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {filteredServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card key={service.id} className="bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 flex flex-col text-left group">
                  <CardHeader className="relative overflow-hidden pb-4">
                    <div className="p-3 bg-primary/10 text-primary rounded-lg w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <CardTitle className="font-display text-xl font-bold">{service.title}</CardTitle>
                    <CardDescription className="text-muted-foreground text-sm mt-2">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between pt-0">
                    <ul className="space-y-2.5 my-4">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#contato" className="w-full mt-4">
                      <Button variant="outline" className="w-full border-border group-hover:border-primary group-hover:text-primary transition-colors">
                        Solicitar Orçamento
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / DIFFERENTIALS */}
      <section id="depoimentos" className="py-24 bg-muted/30 border-t border-border">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="text-primary font-bold text-sm tracking-wider uppercase">Nossos Diferenciais</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Por que escolher a InstalWatts Soluções?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Sabemos que contratar um eletricista exige confiança. Afinal, a segurança da sua fiação elétrica é o que protege sua família e seus bens. Veja por que somos a escolha certa em Itaquera:
            </p>
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold">
                  01
                </div>
                <div>
                  <h4 className="font-bold">Pontualidade e Limpeza</h4>
                  <p className="text-xs text-muted-foreground">Chegamos no horário combinado e deixamos o local limpo.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold">
                  02
                </div>
                <div>
                  <h4 className="font-bold">Preço Justo e Sem Surpresas</h4>
                  <p className="text-xs text-muted-foreground">O valor combinado no orçamento é o valor final do serviço.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold">
                  03
                </div>
                <div>
                  <h4 className="font-bold">Garantia por Escrito</h4>
                  <p className="text-xs text-muted-foreground">Damos garantia formal em todas as nossas instalações.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-card border border-border p-6 rounded-xl relative">
              <div className="text-primary text-4xl font-serif mb-2">“</div>
              <p className="text-sm text-muted-foreground mb-4 italic">
                "Excelente serviço! O eletricista da InstalWatts veio no mesmo dia para resolver um curto no meu chuveiro em Itaquera. Muito profissional e honesto."
              </p>
              <div>
                <h5 className="font-bold text-sm">Marcos Silva</h5>
                <p className="text-xs text-muted-foreground">Morador de Itaquera, SP</p>
              </div>
            </div>
            <div className="bg-card border border-border p-6 rounded-xl relative">
              <div className="text-primary text-4xl font-serif mb-2">“</div>
              <p className="text-sm text-muted-foreground mb-4 italic">
                "Contratei para refazer a fiação da minha loja de roupas. O serviço ficou extremamente organizado, limpo e dentro do prazo. Recomendo muito!"
              </p>
              <div>
                <h5 className="font-bold text-sm">Ana Paula</h5>
                <p className="text-xs text-muted-foreground">Comerciante na ZL</p>
              </div>
            </div>
            <div className="bg-card border border-border p-6 rounded-xl relative">
              <div className="text-primary text-4xl font-serif mb-2">“</div>
              <p className="text-sm text-muted-foreground mb-4 italic">
                "Fizeram a instalação do meu ar-condicionado e a troca do quadro de disjuntores antigos. O atendimento foi nota 10 do início ao fim."
              </p>
              <div>
                <h5 className="font-bold text-sm">Ricardo Gomes</h5>
                <p className="text-xs text-muted-foreground">Residencial Artur Alvim</p>
              </div>
            </div>
            <div className="bg-card border border-border p-6 rounded-xl relative">
              <div className="text-primary text-4xl font-serif mb-2">“</div>
              <p className="text-sm text-muted-foreground mb-4 italic">
                "Preço justo e eletricista muito educado. Explicou todo o problema antes de começar a consertar. Com certeza chamarei novamente."
              </p>
              <div>
                <h5 className="font-bold text-sm">Juliana Mendes</h5>
                <p className="text-xs text-muted-foreground">Moradora de São Mateus</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 border-t border-border">
        <div className="container max-w-4xl text-center flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className="text-primary font-bold text-sm tracking-wider uppercase">Dúvidas Frequentes</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Perguntas Comuns</h2>
            <p className="text-muted-foreground">
              Tem alguma dúvida sobre nossos serviços? Veja as respostas para as perguntas mais frequentes dos nossos clientes.
            </p>
          </div>

          <div className="text-left space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-card border border-border p-6 rounded-lg hover:border-primary/30 transition-colors">
                <h4 className="font-display font-bold text-lg flex items-center gap-3 mb-2">
                  <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                  {faq.q}
                </h4>
                <p className="text-muted-foreground text-sm pl-8 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & BUDGET FORM SECTION */}
      <section id="contato" className="py-24 bg-muted/30 border-t border-border">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="text-primary font-bold text-sm tracking-wider uppercase">Contato</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">Fale Conosco Hoje Mesmo</h2>
              <p className="text-muted-foreground">
                Estamos prontos para atender você. Envie uma mensagem pelo formulário ao lado ou fale diretamente conosco pelos canais abaixo.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base">Nossa Base</h4>
                  <p className="text-sm text-muted-foreground">Itaquera, Zona Leste de São Paulo - SP</p>
                  <p className="text-xs text-primary mt-1">Atendimento em toda a Zona Leste</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base">Telefone / WhatsApp</h4>
                  <p className="text-sm text-muted-foreground">(11) 98920-4571</p>
                  <p className="text-xs text-primary mt-1">Atendimento comercial e emergências</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base">Horário de Funcionamento</h4>
                  <p className="text-sm text-muted-foreground">Segunda a Sábado: 08:00 às 18:00</p>
                  <p className="text-xs text-primary mt-1">Plantão de Emergência: 24 Horas</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder/Visual representation of coverage area */}
            <div className="border border-border rounded-xl overflow-hidden bg-card relative">
              <div className="p-6 pb-4">
                <h4 className="font-display font-bold text-base mb-2 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Área de Cobertura - Zona Leste
                </h4>
                <p className="text-xs text-muted-foreground">
                  Clique nos marcadores para ver os bairros que atendemos. A área destacada em amarelo é nossa zona de cobertura.
                </p>
              </div>
              <MapView
                initialCenter={{ lat: -23.5505, lng: -46.4663 }}
                initialZoom={13}
                onMapReady={handleMapReady}
                className="h-[400px] w-full"
              />
            </div>
          </div>

          {/* Budget Form */}
          <div className="lg:col-span-7 bg-card border border-border p-8 rounded-xl shadow-xl">
            <h3 className="font-display font-bold text-2xl mb-2">Solicitar Orçamento Rápido</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Preencha os dados abaixo para receber uma estimativa de preço sem compromisso.
            </p>

            <form onSubmit={handleBudgetSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Seu Nome *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: João Silva" 
                    className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                    value={budgetForm.name}
                    onChange={(e) => setBudgetForm({...budgetForm, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Seu Telefone (WhatsApp) *</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="Ex: (11) 98920-4571" 
                    className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                    value={budgetForm.phone}
                    onChange={(e) => setBudgetForm({...budgetForm, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tipo de Serviço *</label>
                  <select 
                    required
                    className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors appearance-none"
                    value={budgetForm.serviceType}
                    onChange={(e) => setBudgetForm({...budgetForm, serviceType: e.target.value})}
                  >
                    <option value="" disabled>Selecione uma opção</option>
                    <option value="Instalação Residencial">Instalação Residencial</option>
                    <option value="Reforma Elétrica / Fiação">Reforma Elétrica / Fiação</option>
                    <option value="Serviço Comercial">Serviço Comercial</option>
                    <option value="Manutenção / Reparo Rápido">Manutenção / Reparo Rápido</option>
                    <option value="Emergência / Pane Elétrica">Emergência / Pane Elétrica</option>
                    <option value="Outros Serviços">Outros Serviços</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Sua Região / Bairro</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Itaquera" 
                    className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                    value={budgetForm.location}
                    onChange={(e) => setBudgetForm({...budgetForm, location: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Descreva brevemente o que precisa</label>
                <textarea 
                  rows={4}
                  placeholder="Ex: Preciso trocar o disjuntor do chuveiro que está desarmando toda vez que ligo..." 
                  className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  value={budgetForm.description}
                  onChange={(e) => setBudgetForm({...budgetForm, description: e.target.value})}
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6 text-base shadow-lg shadow-primary/10 transition-transform active:scale-95">
                Enviar Solicitação via WhatsApp
                <Zap className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-muted py-12 border-t border-border">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="InstalWatts Logo" className="h-10 w-auto object-contain" />
          </div>
          <p className="text-xs text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} InstalWatts Soluções. Todos os direitos reservados. <br />
            Eletricista Profissional em Itaquera, Zona Leste de São Paulo - SP.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://wa.me/5511989204571" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              WhatsApp
            </a>
            <span className="text-muted-foreground/30">|</span>
            <button 
              onClick={() => handlePlaceholderClick("Instagram")}
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Instagram
            </button>
            <span className="text-muted-foreground/30">|</span>
            <button 
              onClick={() => handlePlaceholderClick("Facebook")}
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Facebook
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
