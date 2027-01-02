import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Home from "@/pages/Home";
import { lazyRoute } from "@/lib/lazyRoute";
import Lenis from 'lenis';
import { useEffect, lazy, Suspense } from "react";
import { aplicarLectura, cargarLectura } from "@/lib/lectura";

// Code-splitting: solo Home va en el bundle inicial (es la landing pública y
// define el LCP). Todo lo demás — dashboards, admin, course player — se carga
// bajo demanda; un visitante que solo mira la landing no descarga nada de eso.
// Las páginas públicas usan lazyRoute: main.tsx precarga el chunk de la ruta
// actual antes de montar, para no borrar el HTML prerenderizado con un fallback.
const PreparaTusExamenes = lazyRoute(() => import("@/pages/PreparaTusExamenes"));
const Together = lazyRoute(() => import("@/pages/Together"));
const SinLimites = lazyRoute(() => import("@/pages/SinLimites"));
const Neurodivergentes = lazyRoute(() => import("@/pages/Neurodivergentes"));
const AsiTrabajamos = lazyRoute(() => import("@/pages/AsiTrabajamos"));
const PorDentro = lazyRoute(() => import("@/pages/PorDentro"));
const PreguntasFrecuentes = lazyRoute(() => import("@/pages/PreguntasFrecuentes"));
const ExamenesLibresResultados = lazyRoute(() => import("@/pages/ExamenesLibresResultados"));
const PorQueBarkley = lazyRoute(() => import("@/pages/PorQueBarkley"));
const Electivos = lazyRoute(() => import("@/pages/Electivos"));
const PlataformaNivel = lazyRoute(() => import("@/pages/PlataformaNivel"));
const HomeEn = lazyRoute(() => import("@/pages/en/HomeEn"));
const SupportEn = lazyRoute(() => import("@/pages/en/SupportEn"));
const PrivacyPolicy = lazyRoute(() => import("@/pages/Legal").then((m) => ({ default: m.PrivacyPolicy })));

function RedirectPlanes2026() {
  useEffect(() => {
    window.location.replace("/#precio");
  }, []);
  return null;
}
const TermsOfUse = lazyRoute(() => import("@/pages/Legal").then((m) => ({ default: m.TermsOfUse })));
const RefundPolicy = lazyRoute(() => import("@/pages/Legal").then((m) => ({ default: m.RefundPolicy })));

const PRECARGA: Record<string, () => Promise<void>> = {
  "/prepara-tus-examenes": PreparaTusExamenes.preload,
  "/together": Together.preload,
  "/sin-limites": SinLimites.preload,
  "/neurodivergentes": Neurodivergentes.preload,
  "/asi-trabajamos": AsiTrabajamos.preload,
  "/adulto-acompanante": PorDentro.preload,
  "/asi-esta-construido": PorDentro.preload,
  "/todo-incluido": PorDentro.preload,
  "/herramientas-de-estudio": PorDentro.preload,
  "/preguntas-frecuentes": PreguntasFrecuentes.preload,
  "/examenes-libres-y-resultados": ExamenesLibresResultados.preload,
  "/por-que-barkley": PorQueBarkley.preload,
  "/electivos": Electivos.preload,
  "/privacidad": PrivacyPolicy.preload,
  "/terminos": TermsOfUse.preload,
  "/reembolso": RefundPolicy.preload,
  "/plataforma": PlataformaNivel.preload,
  "/en": HomeEn.preload,
  "/en/support": SupportEn.preload,
};

export function preloadRoute(pathname: string): Promise<void> {
  const base = "/" + (pathname.split("/")[1] ?? "");
  return (PRECARGA[pathname.replace(/\/$/, "")] ?? PRECARGA[base])?.() ?? Promise.resolve();
}

const NotFound = lazy(() => import("@/pages/not-found"));
const MallasCurriculares = lazy(() => import("@/pages/MallasCurriculares"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const VorticeInicio = lazy(() => import("@/pages/vortice/VorticeInicio"));
const VorticeAdmin = lazy(() => import("@/pages/vortice/VorticeAdmin"));
const ContenidoAdmin = lazy(() => import("@/pages/vortice/ContenidoAdmin"));
const VorticeSemana = lazy(() => import("@/pages/vortice/VorticeSemana"));
const VorticeCurriculo = lazy(() => import("@/pages/vortice/VorticeCurriculo"));
const VorticeCalendario = lazy(() => import("@/pages/vortice/VorticeCalendario"));
const VorticePortafolio = lazy(() => import("@/pages/vortice/VorticePortafolio"));
const VorticeApoyo = lazy(() => import("@/pages/vortice/VorticeApoyo"));
const VorticeSimulador = lazy(() => import("@/pages/vortice/VorticeSimulador"));
const VorticeAula = lazy(() => import("@/pages/vortice/VorticeAula"));
const DemoPublica = lazy(() => import("@/pages/vortice/DemoPublica"));
const AulaRevisionOa26 = import.meta.env.DEV ? lazy(() => import("@/pages/vortice/AulaRevisionOa26")) : null;
const VisorLibroDemo = import.meta.env.DEV ? lazy(() => import("@/pages/vortice/VisorLibroDemo")) : null;
const VorticeMapa = lazy(() => import("@/pages/vortice/VorticeMapa"));
const VorticeMiAno = lazy(() => import("@/pages/vortice/VorticeMiAno"));
const VorticeEvaluacion = lazy(() => import("@/pages/vortice/VorticeEvaluacion"));
const FamiliaVista = lazy(() => import("@/pages/vortice/FamiliaVista"));
const TutorBandeja = lazy(() => import("@/pages/vortice/TutorBandeja"));
const CoursePlayer = lazy(() => import("@/pages/CoursePlayer"));
const DriveSync = lazy(() => import("@/pages/DriveSync"));
const TextbookConfig = lazy(() => import("@/pages/TextbookConfig"));
const Reservations = lazy(() => import("@/pages/Reservations"));
const PlanSettings = lazy(() => import("@/pages/PlanSettings"));
const LevelPlanSettings = lazy(() => import("@/pages/LevelPlanSettings"));
const BarkleyAdmin = lazy(() => import("@/pages/BarkleyAdmin"));
const EvaluacionesPerfilAdmin = lazy(() => import("@/pages/EvaluacionesPerfilAdmin"));
const EvaluationLinksAdmin = lazy(() => import("@/pages/EvaluationLinksAdmin"));
const GeminiCopilotsAdmin = lazy(() => import("@/pages/GeminiCopilotsAdmin"));
const FaqAdmin = lazy(() => import("@/pages/FaqAdmin"));
const PaesAdmin = lazy(() => import("@/pages/PaesAdmin"));
const ReservationsAdmin = lazy(() => import("@/pages/ReservationsAdmin"));
const AcademicCopilot = lazy(() => import("@/pages/AcademicCopilot"));
const SalesChatbot = lazy(() => import("@/components/SalesChatbot"));
const PlanHijo = lazy(() => import("@/pages/PlanHijo"));
const PaymentResult = lazy(() => import("@/pages/PaymentResult"));

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}

// Páginas públicas donde una familia puede tener dudas. La portada y sus secciones montan el chat en Home.
const CON_CHAT = new Set([
  "/prepara-tus-examenes", "/neurodivergentes", "/sin-limites", "/asi-trabajamos", "/adulto-acompanante",
  "/asi-esta-construido", "/todo-incluido", "/herramientas-de-estudio", "/preguntas-frecuentes",
  "/examenes-libres-y-resultados", "/por-que-barkley", "/electivos", "/plan",
]);

function ChatPublico() {
  const [ruta] = useLocation();
  return CON_CHAT.has(ruta) ? <Suspense fallback={null}><SalesChatbot /></Suspense> : null;
}

function Router() {
  return (
    <Suspense fallback={null}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/colegio" component={Home} />
      <Route path="/formacion" component={Home} />
      <Route path="/familias" component={Home} />
      <Route path="/admision" component={Home} />
      <Route path="/plataforma/:nivel" component={PlataformaNivel} />
      <Route path="/en" component={HomeEn} />
      <Route path="/en/support" component={SupportEn} />
      <Route path="/prepara-tus-examenes" component={PreparaTusExamenes} />
      <Route path="/together/:sala?" component={Together} />
      <Route path="/sin-limites" component={SinLimites} />
      <Route path="/neurodivergentes" component={Neurodivergentes} />
      <Route path="/asi-trabajamos" component={AsiTrabajamos} />
      <Route path="/adulto-acompanante">{() => <PorDentro ruta="/adulto-acompanante" />}</Route>
      <Route path="/asi-esta-construido">{() => <PorDentro ruta="/asi-esta-construido" />}</Route>
      <Route path="/todo-incluido">{() => <PorDentro ruta="/todo-incluido" />}</Route>
      <Route path="/herramientas-de-estudio">{() => <PorDentro ruta="/herramientas-de-estudio" />}</Route>
      <Route path="/preguntas-frecuentes" component={PreguntasFrecuentes} />
      <Route path="/examenes-libres-y-resultados" component={ExamenesLibresResultados} />
      <Route path="/plan" component={PlanHijo} />
      <Route path="/por-que-barkley" component={PorQueBarkley} />
      <Route path="/electivos" component={Electivos} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/vortice/demo/:modulo?" component={DemoPublica} />
      <Route path="/vortice/admin" component={VorticeAdmin} />
      <Route path="/vortice/contenido" component={ContenidoAdmin} />
      <Route path="/vortice" component={VorticeInicio} />
      <Route path="/vortice/semana" component={VorticeSemana} />
      <Route path="/vortice/curriculo" component={VorticeCurriculo} />
      <Route path="/vortice/calendario" component={VorticeCalendario} />
      <Route path="/vortice/portafolio" component={VorticePortafolio} />
      <Route path="/vortice/apoyo" component={VorticeApoyo} />
      <Route path="/vortice/simulador" component={VorticeSimulador} />
      {AulaRevisionOa26 && <Route path="/vortice/aula/revision/oa26" component={AulaRevisionOa26} />}
      {VisorLibroDemo && <Route path="/vortice/visor-demo" component={VisorLibroDemo} />}
      <Route path="/mallas" component={MallasCurriculares} />
      <Route path="/vortice/mallas" component={MallasCurriculares} />
      <Route path="/vortice/aula" component={VorticeAula} />
      <Route path="/vortice/aula/:oaId" component={VorticeAula} />
      <Route path="/vortice/conocimientos" component={VorticeMapa} />
      <Route path="/vortice/mi-ano" component={VorticeMiAno} />
      <Route path="/vortice/evaluacion/:evaluacionId" component={VorticeEvaluacion} />
      <Route path="/tutor" component={TutorBandeja} />
      <Route path="/familia" component={FamiliaVista} />
      <Route path="/course/:id" component={CoursePlayer} />
      <Route path="/drive-sync" component={DriveSync} />
      <Route path="/textbook-config" component={TextbookConfig} />
      <Route path="/reservations" component={Reservations} />
      <Route path="/plan-settings" component={PlanSettings} />
      <Route path="/level-plan-settings" component={LevelPlanSettings} />
      <Route path="/planes-2026" component={RedirectPlanes2026} />
      <Route path="/barkley-admin" component={BarkleyAdmin} />
      <Route path="/admin/evaluaciones-perfil" component={EvaluacionesPerfilAdmin} />
      <Route path="/evaluation-links-admin" component={EvaluationLinksAdmin} />
      <Route path="/gemini-copilots-admin" component={GeminiCopilotsAdmin} />
      <Route path="/faq-admin" component={FaqAdmin} />
      <Route path="/paes-admin" component={PaesAdmin} />
      <Route path="/reservations-admin" component={ReservationsAdmin} />
      <Route path="/academic-copilot" component={AcademicCopilot} />
      <Route path="/payment-result" component={PaymentResult} />
      <Route path="/privacidad" component={PrivacyPolicy} />
      <Route path="/terminos" component={TermsOfUse} />
      <Route path="/reembolso" component={RefundPolicy} />
      <Route component={NotFound} />
    </Switch>
    </Suspense>
  );
}

function App() {
  useEffect(() => {
    aplicarLectura(cargarLectura());
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        {/* <SmoothScroll /> */}
        <TooltipProvider>
          <Toaster />
          <Router />
          <ChatPublico />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
