"use client"

import type React from "react"
import { useState } from "react"
import {
  ArrowRight,
  Check,
  Phone,
  Mail,
  ShieldCheck,
  TrendingUp,
  MapPin,
  ClipboardCheck,
  CalendarClock,
  PackageCheck,
  Route,
  Users,
  BarChart3,
  FileText,
  Sparkles,
  Target,
  Calendar,
  Navigation,
  Receipt,
} from "lucide-react"
import { LogoCarousel } from "@/components/logo-carousel"
import Script from "next/script"

const clientLogos = [
  "/sfa2/bonus-locks.webp",
  "/sfa2/elvi-grp.webp",
  "/sfa2/Europa.webp",
  "/sfa2/gravity.webp",
  "/sfa2/Jollu.webp",
  "/sfa2/kelvin.webp",
  "/sfa2/omni.webp",
  "/sfa2/plaza cables.webp",
  "/sfa2/prayag.webp",
  "/sfa2/pure flow.webp",
  "/sfa2/RN VALVES.webp",
  "/sfa2/sirca.webp",
  "/sfa2/sparsh pearl.webp",
  "/sfa2/TMt plus.webp",
]




export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <Hero />
        <LogoCarousel logos={clientLogos} />
        {/* <ProofBar /> */}
        <ValueProps />
        <Modules />
        <HowItWorks />
        <Benefits />
        <UseCases />
        <FAQ />
        <FinalCTA />
        <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </main>
      <Footer />
    </div>
  )
}

function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  return (
    <>
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3 max-w-40">
          <img src="/sfa2/basiq360-logo.png" alt="Basiq360" />
          {/* <div className="h-9 w-9 rounded-xl bg-[#004BAB]/10 grid place-items-center">
            <span className="font-black text-[#004BAB]">B</span>
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Basiq360</p>
            <p className="text-xs text-slate-500">Sales Force Automation</p>
          </div> */}
        </div>

        <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
          <a className="hover:text-slate-900" href="#features">
            Features
          </a>
          <a className="hover:text-slate-900" href="#modules">
            Modules
          </a>
          <a className="hover:text-slate-900" href="#how-it-works">
            How it works
          </a>
          <a className="hover:text-slate-900" href="#faq">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="hidden rounded-xl border px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 md:inline-flex"
            href="tel:+919350059390"
          >
            <Phone className="mr-2 h-4 w-4" />
            Call
          </a>
          <button 
          onClick={() => setIsModalOpen(true)}
            className="inline-flex rounded-xl bg-[#004BAB] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95"
          >
            Get a Demo <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
    <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  return (
    <>
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-40 h-[520px] w-[520px] rounded-full bg-[#004BAB]/10 blur-3xl" />
        <div className="absolute -right-20 top-10 h-[460px] w-[460px] rounded-full bg-[#FFA500]/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#FFA500]" />
            Field Sales + Order + Follow-up + Targets in one app
          </div>

          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight md:text-5xl">
            Sales Force Automation that turns daily field activity into measurable growth
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            Manage your field sales team end-to-end: attendance with location, check-ins, primary & secondary orders,
            follow-ups, enquiries, events, targets, travel plans, expenses and more.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Pill icon={<ClipboardCheck className="h-4 w-4" />} text="Attendance + geo + selfie" />
            <Pill icon={<MapPin className="h-4 w-4" />} text="Counter visits & check-ins" />
            <Pill icon={<PackageCheck className="h-4 w-4" />} text="Primary/Secondary orders" />
            <Pill icon={<BarChart3 className="h-4 w-4" />} text="Targets & performance dashboard" />
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center rounded-2xl bg-[#004BAB] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
            >
              Book Free Demo <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <a
              href="#modules"
              className="inline-flex items-center justify-center rounded-2xl border px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Explore Modules
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#004BAB]" />
              Role-based access for users & managers
            </span>
            <span className="inline-flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#FFA500]" />
              Built for distributors, dealers & retail networks
            </span>
          </div>
        </div>

        <div className="relative items-center">
          <div className="absolute -inset-4 -z-10 rounded-[32px] bg-gradient-to-b from-[#004BAB]/15 to-[#FFA500]/10 blur-xl" />
          <video
              src="/sfa2/SFA Video.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-auto rounded-xl overflow-hidden"
            >
              Your browser does not support the video tag.
            </video>
          {/* <div className="rounded-[28px] border bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Request a demo</p>
                <p className="text-xs text-slate-500">We'll share pricing + a quick walkthrough</p>
              </div>
              <div className="rounded-xl bg-slate-900 px-3 py-1 text-xs font-semibold text-white">15 min</div>
            </div>

            <LeadForm />
            

            <div className="mt-4 rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-semibold">What you'll see in the demo</p>
              <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#004BAB]" />
                  Attendance + check-in workflows
                </li>
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#004BAB]" />
                  Primary/secondary order capture & approvals
                </li>
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#004BAB]" />
                  Follow-ups, enquiries, targets & reports
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <MiniStat label="Modules" value="12+" />
            <MiniStat label="Manager controls" value="Yes" />
          </div> */}
        </div>
      </div>
    </section>
    <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      /></>
  )
}

// function LeadForm() {
//   const [isLoading, setIsLoading] = useState(false)
//   const [formData, setFormData] = useState({
//     fullName: "",
//     workEmail: "",
//     phone: "",
//     company: "",
//     teamSize: "",
//     automate: "",
//   })

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setIsLoading(true)

//     try {
//       const response = await fetch("/api/demo-request", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       })

//       if (response.ok) {
//         alert("Demo request submitted! We'll be in touch soon.")
//         setFormData({ fullName: "", workEmail: "", phone: "", company: "", teamSize: "", automate: "" })
//       } else {
//         alert("Something went wrong. Please try again.")
//       }
//     } catch (error) {
//       alert("Error submitting form. Please try again.")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <form id="lead" className="mt-5 grid gap-3" onSubmit={handleSubmit}>
//       <div className="grid gap-3 sm:grid-cols-2">
//         <Input
//           label="Full Name"
//           placeholder="Your name"
//           name="fullName"
//           value={formData.fullName}
//           onChange={handleInputChange}
//           required
//         />
//         <Input
//           label="Work Email"
//           placeholder="name@company.com"
//           type="email"
//           name="workEmail"
//           value={formData.workEmail}
//           onChange={handleInputChange}
//           required
//         />
//       </div>
//       <div className="grid gap-3 sm:grid-cols-2">
//         <Input
//           label="Phone"
//           placeholder="+91"
//           name="phone"
//           value={formData.phone}
//           onChange={handleInputChange}
//           required
//         />
//         <Input
//           label="Company"
//           placeholder="Business / Brand"
//           name="company"
//           value={formData.company}
//           onChange={handleInputChange}
//           required
//         />
//       </div>
//       <Select
//         label="Team size"
//         options={["1–5", "6–20", "21–50", "51–200", "200+"]}
//         name="teamSize"
//         value={formData.teamSize}
//         onChange={handleInputChange}
//         required
//       />
//       <Textarea
//         label="What do you want to automate?"
//         placeholder="e.g., field visits, orders, follow-ups, targets, expenses..."
//         name="automate"
//         value={formData.automate}
//         onChange={handleInputChange}
//         required
//       />
//       <button
//         className="mt-1 inline-flex items-center justify-center rounded-2xl bg-[#004BAB] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-50"
//         type="submit"
//         disabled={isLoading}
//       >
//         {isLoading ? "Submitting..." : "Get Demo + Pricing"} <ArrowRight className="ml-2 h-4 w-4" />
//       </button>
//       <p className="text-xs text-slate-500">
//         By submitting, you agree to be contacted by Basiq360 for product demo & onboarding.
//       </p>
//     </form>
//   )
// }

// function ProofBar() {
//   return (
//     <section className="border-y bg-slate-50">
//       <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 px-4 py-8 md:grid-cols-3">
//         <div>
//           <p className="text-sm font-semibold">Trusted by teams who sell on-ground</p>
//           <p className="text-xs text-slate-600">Replace this with client logos strip</p>
//         </div>
//         <div className="md:col-span-2">
//           <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//             {Array.from({ length: 4 }).map((_, i) => (
//               <div
//                 key={i}
//                 className="h-10 rounded-xl border bg-white grid place-items-center text-xs font-semibold text-slate-400"
//               >
//                 LOGO
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
}
function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal content */}
        <div className="p-6 sm:p-8">
          <div className="text-lg font-bold text-slate-900">Book your free demo</div>
          <p className="mt-1 text-sm text-slate-600">Get a walkthrough tailored to your sales process in 20 mins.</p>

          <Script src="https://js-na2.hsforms.net/forms/embed/242830238.js"></Script>
            <div className="hs-form-frame" data-region="na2" data-form-id="371299e1-44d5-4eab-bb07-cf9c760665f0" data-portal-id="242830238"></div>

          
        </div>
      </div>
    </div>
  )
}

// function FormComponent() {
//     return (
//         <>
//             <Script src="/sfa2/https://js-na2.hsforms.net/forms/embed/242830238.js"></Script>
//             <div className="hs-form-frame" data-region="na2" data-form-id="371299e1-44d5-4eab-bb07-cf9c760665f0" data-portal-id="242830238"></div>
//         </>
//     )
// }

function ValueProps() {
  const items = [
    {
      icon: <Users className="h-7 w-7" />,
      title: "One app for Sales Users + Reporting Managers",
      desc: "Managers can view team attendance, check-ins, orders, enquiries, events, targets and expenses—without chasing updates.",
      tone: "blue",
    },
    {
      icon: <Route className="h-7 w-7" />,
      title: "Plan routes, execute visits, capture outcomes",
      desc: "Track counter visits, travel kms, day start/day end, and proof of work with descriptions, documents and images.",
      tone: "amber",
    },
    {
      icon: <PackageCheck className="h-7 w-7" />,
      title: "Faster order capture with approval workflows",
      desc: "Primary and secondary ordering with clear statuses (draft, pending, approved, rejected, dispatched, etc.).",
      tone: "blue",
    },
  ]

  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-14">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-black tracking-tight">Everything your field team needs—daily</h2>
        <p className="mt-3 text-slate-600">
          Built for organizations selling through distributors, dealers and retailers. Turn field activity into
          visibility, discipline and predictable performance.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <div
            key={it.title}
            className="group rounded-3xl border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start gap-4">
              <IconBadge tone={it.tone as any}>{it.icon}</IconBadge>
              <div>
                <p className="text-base font-semibold leading-snug">{it.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border bg-gradient-to-r from-[#004BAB]/6 to-[#FFA500]/6 p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <MiniFeature title="Attendance" desc="Location + image capture, work hours, 3-month view" tone="blue" />
          <MiniFeature title="Check-ins" desc="Counter visits, travel kms, visit outcomes & uploads" tone="amber" />
          <MiniFeature title="Targets" desc="Sales & visit targets, required rate/day, 5-month view" tone="blue" />
        </div>
      </div>
    </section>
  )
}

function Modules() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const modules = [
    {
      icon: <ClipboardCheck className="h-6 w-6" />,
      title: "Attendance",
      points: [
        "Location enablement + image capture",
        "Work within location / outstation selection",
        "Past 3 months summary + work hours",
      ],
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Check-in & Visits",
      points: [
        "Day start/day end, total counter visits",
        "New counters + travel kms",
        "Create orders, follow-ups, uploads from visit",
      ],
    },
    {
      icon: <PackageCheck className="h-6 w-6" />,
      title: "Primary Orders",
      points: ["Draft → pending → approved/rejected", "Edit products & quantities", "Dispatch statuses visibility"],
    },
    {
      icon: <PackageCheck className="h-6 w-6" />,
      title: "Secondary Orders",
      points: [
        "Retailer selection + assigned distributor",
        "Save draft or finalize",
        "Manager visibility for team orders",
      ],
    },
    {
      icon: <CalendarClock className="h-6 w-6" />,
      title: "Follow-ups",
      points: [
        "Pending / upcoming / complete tabs",
        "Schedule date + time + remarks",
        "Convert pending to complete with remarks",
      ],
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Dashboard & Enquiries",
      points: [
        "Primary/secondary targets vs achievements",
        "Enquiry pipeline: qualified → win/loss",
        "Capture source, temperature (hot/warm/cold)",
      ],
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: "Event Plans",
      points: ["Pending/approved/completed/cancel", "Budget + participants + uploads", "Approvals by seniors/managers"],
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Target Management",
      points: ["Sales target + visit target", "Required rate per day", "5-month performance view"],
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Travel Plans",
      points: [
        "Calendar-based planning with color codes",
        "Purpose + area to be visited",
        "Approval workflow (pending/approved/rejected)",
      ],
    },
    {
      icon: <Receipt className="h-6 w-6" />,
      title: "Expense Management",
      points: ["Local + outstation conveyance", "Bills upload + approvals", "Pending/approved/rejected tracking"],
    },
  ]

  return (
    <>
    <section id="modules" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-black tracking-tight">Modules included in SFA</h2>
          <p className="mt-3 text-slate-600">
            Built from real field workflows: attendance, check-ins, ordering, follow-ups and manager oversight.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {modules.map((m, idx) => (
            <div
              key={m.title}
              className="group rounded-3xl border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#004BAB]/15 to-[#FFA500]/10 text-[#004BAB]">
                  <div className="transition-transform duration-200 group-hover:rotate-3 group-hover:scale-110">
                    {m.icon}
                  </div>
                </div>
                <p className="text-base font-semibold">{m.title}</p>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-slate-600">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 text-[#FFA500]" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
              <button
              onClick={() => setIsModalOpen(true)}
                className="mt-4 inline-flex items-center text-sm font-semibold text-[#004BAB] hover:opacity-90"
              >
                See in demo <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
    <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      </>
  )
}

function HowItWorks() {
  const steps = [
    {
      title: "Day starts with Attendance",
      desc: "Sales user marks attendance with location settings enabled and image capture.",
      icon: <ClipboardCheck className="h-6 w-6" />,
      tone: "blue",
    },
    {
      title: "Execute Check-ins",
      desc: "Record customer visits, add description of work started, upload documents/images and take actions.",
      icon: <Navigation className="h-6 w-6" />,
      tone: "amber",
    },
    {
      title: "Capture Orders",
      desc: "Create primary orders for distributors and secondary orders for retailers/direct dealers with status tracking.",
      icon: <PackageCheck className="h-6 w-6" />,
      tone: "blue",
    },
    {
      title: "Plan Follow-ups & Targets",
      desc: "Schedule next actions, track pending/upcoming, and monitor targets vs achievement on dashboard.",
      icon: <Target className="h-6 w-6" />,
      tone: "amber",
    },
    {
      title: "Managers review & approve",
      desc: "Reporting managers see team activities, approve orders/expenses/events and coach performance.",
      icon: <BarChart3 className="h-6 w-6" />,
      tone: "blue",
    },
  ]

  return (
    <section id="how-it-works" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-28 h-[420px] w-[420px] rounded-full bg-[#004BAB]/10 blur-3xl" />
        <div className="absolute -right-24 -bottom-28 h-[420px] w-[420px] rounded-full bg-[#FFA500]/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-3xl font-black tracking-tight">How SFA works (real field workflow)</h2>
            <p className="mt-3 text-slate-600">
              Your team follows a simple, repeatable process that builds visibility and accountability.
            </p>

            <div className="mt-7 grid gap-3">
              {steps.map((s, idx) => (
                <div
                  key={s.title}
                  className="group rounded-3xl border bg-white/90 p-5 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-slate-900 text-xs font-bold text-white">
                      {idx + 1}
                    </div>

                    <div className="flex-1">
                      <p className="text-base font-semibold">{s.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
                    </div>

                    <div className="grid h-12 w-12 place-items-center rounded-2xl border bg-gradient-to-br from-[#004BAB]/10 to-[#FFA500]/10">
                      <div className="text-[#004BAB] transition-transform duration-200 group-hover:rotate-3 group-hover:scale-110">
                        {s.icon}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border bg-white/70 p-6 shadow-sm backdrop-blur">
            <video
              src="/sfa2/One App many solutions.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-full"
            >
              Your browser does not support the video tag.
            </video>
            {/* <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">Add your product visuals here</p>
                <p className="mt-2 text-sm text-slate-600">
                  Replace this area with app screenshots (attendance, check-in summary, order form, follow-up list).
                </p>
              </div>
              <div className="hidden md:block rounded-2xl bg-[#004BAB] px-3 py-1 text-xs font-semibold text-white">
                Screens
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="group aspect-[4/3] rounded-2xl border bg-white grid place-items-center text-xs font-semibold text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="transition-transform duration-200 group-hover:scale-105">Screenshot</span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border bg-gradient-to-r from-[#004BAB]/6 to-[#FFA500]/6 p-4">
              <p className="text-sm font-semibold">Tip</p>
              <p className="mt-1 text-sm text-slate-600">
                Add 4 core screens: Attendance, Visit Summary, Order Form, Follow-up List.
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  const benefits = [
    {
      title: "Higher productivity per rep",
      desc: "Less manual reporting, more structured visits, and instant visibility for managers.",
    },
    {
      title: "Better coverage & discipline",
      desc: "Planned check-ins + travel tracking ensures consistent beat coverage.",
    },
    {
      title: "Faster order cycles",
      desc: "Capture orders on visit, route approvals, and track dispatch statuses.",
    },
    {
      title: "Pipeline & enquiry tracking",
      desc: "Convert qualified enquiries to wins, and analyze losses to improve conversion.",
    },
    {
      title: "Control expenses",
      desc: "Standardize local/outstation claims with bill uploads and approvals.",
    },
    {
      title: "Manager-level oversight",
      desc: "Managers can view team activities across modules to coach and improve performance.",
    },
  ]

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-black tracking-tight">Outcomes you can expect</h2>
          <p className="mt-3 text-slate-600">
            Built to drive adoption in field teams while giving leaders the controls they need.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-3xl border bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold">{b.title}</p>
              <p className="mt-2 text-sm text-slate-600">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function UseCases() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const usecases = [
    {
      title: "FMCG / CPG distribution",
      desc: "Beat plans, retailer check-ins, secondary sales capture, POP & gift distribution.",
    },
    {
      title: "Building materials",
      desc: "Dealer visits, order capture, enquiry tracking, and field team productivity visibility.",
    },
    {
      title: "Pharma / healthcare",
      desc: "MR coverage, follow-ups, sample/POP tracking, expenses with approvals.",
    },
    {
      title: "Consumer durables",
      desc: "Retail coverage, order collection, event plans and target achievement monitoring.",
    },
  ]

  return (
    <>
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Who is this for?</h2>
          <p className="mt-3 text-slate-600">
            If you manage a field sales team across distributors/dealers/retailers, SFA helps you run daily execution
            like a system.
          </p>

          <div className="mt-6 rounded-3xl border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold">Common pain points we solve</p>
            <ul className="mt-3 grid gap-2 text-sm text-slate-600">
              {[
                "No visibility on daily visits and outcomes",
                "Orders delayed due to manual processes",
                "Follow-ups missed; pipeline not tracked",
                "Targets assigned but not monitored daily",
                "Expense claims hard to verify",
              ].map((p) => (
                <li key={p} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#004BAB]" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-4">
          {usecases.map((u) => (
            <div key={u.title} className="rounded-3xl border bg-slate-50 p-6">
              <p className="text-sm font-semibold">{u.title}</p>
              <p className="mt-2 text-sm text-slate-600">{u.desc}</p>
            </div>
          ))}

          <div className="rounded-3xl border bg-[#004BAB] p-6 text-white">
            <p className="text-sm font-semibold">Want to see your exact workflow?</p>
            <p className="mt-2 text-sm text-white/85">
              Book a demo and we'll map your current process to the modules (orders, approvals, targets, travel &
              expenses).
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-4 inline-flex items-center rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-900"
            >
              Book Demo <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
    <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      </>
    
  )
}

function FAQ() {
  const faqs = [
    {
      q: "What is Sales Force Automation (SFA)?",
      a: "SFA is a system that helps field sales teams manage daily execution—attendance, visits, orders, follow-ups, targets and reporting—in a structured way.",
    },
    {
      q: "Can managers see team activities?",
      a: "Yes. Reporting Managers can view attendance, check-ins, orders, enquiries, event plans, targets, travel plans and expenses for their assigned team.",
    },
    {
      q: "Does it support both primary and secondary orders?",
      a: "Yes. The app supports primary orders (distributors/direct dealers) and secondary orders (retailers/direct dealers) with drafts, approvals and statuses.",
    },
    {
      q: "How are follow-ups handled?",
      a: "Follow-ups are organized into Pending, Upcoming and Complete tabs. Users can schedule date/time and close follow-ups with remarks.",
    },
    {
      q: "Can expenses be controlled?",
      a: "Yes. Local and outstation conveyance can be claimed with bill uploads and approval workflows (pending/approved/rejected).",
    },
  ]

  return (
    <section id="faq" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-black tracking-tight">Frequently asked questions</h2>
          <p className="mt-3 text-slate-600">Quick answers to help you evaluate SFA for your sales team.</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-3xl border bg-white p-6 shadow-sm">
              <summary className="cursor-pointer list-none text-sm font-semibold">
                <span>{f.q}</span>
                <span className="float-right text-slate-400 group-open:rotate-90 transition">›</span>
              </summary>
              <p className="mt-3 text-sm text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  return (
    <>
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="rounded-[36px] bg-gradient-to-r from-[#004BAB] to-[#003b8a] p-8 text-white md:p-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-2xl font-black tracking-tight md:text-3xl">Ready to streamline your field sales?</h3>
            <p className="mt-3 text-white/85">
              Get a tailored walkthrough of attendance, check-ins, orders, follow-ups, targets and manager visibility.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
              onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900"
              >
                Book Demo <ArrowRight className="ml-2 h-4 w-4" />
              </button>
              <a
                href="tel:+919350059390"
                className="inline-flex items-center rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
              >
                <Phone className="mr-2 h-4 w-4" /> Call +91 935 005 9390
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 p-6">
            <p className="text-sm font-semibold">Contact</p>
            <div className="mt-4 grid gap-3 text-sm text-white/90">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +91 935 005 9390
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> vikas@basiq360.com
              </div>
            </div>
            <p className="mt-4 text-xs text-white/70">
              Replace with your official sales inbox or CRM routing as needed.
            </p>
          </div>
        </div>
      </div>
    </section>
    <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      </>
  )
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-sm">
            <p className="font-semibold">Basiq360</p>
            <p className="text-slate-500">Sales Force Automation</p>
          </div>
          <div className="text-xs text-slate-500">© {new Date().getFullYear()} Basiq360. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}

// ---------- UI Components ----------

function Pill({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
      <span className="text-[#004BAB]">{icon}</span>
      <span className="font-medium">{text}</span>
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border bg-white p-4 shadow-sm">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-black tracking-tight">{value}</p>
    </div>
  )
}

function IconBadge({
  tone,
  children,
}: {
  tone: "blue" | "amber"
  children: React.ReactNode
}) {
  const cls =
    tone === "amber"
      ? "from-[#FFA500]/20 to-[#004BAB]/5 text-[#FFA500]"
      : "from-[#004BAB]/20 to-[#FFA500]/5 text-[#004BAB]"

  return (
    <div className={"grid h-14 w-14 shrink-0 place-items-center rounded-2xl border bg-gradient-to-br " + cls}>
      <div className="transition-transform duration-200 group-hover:rotate-3 group-hover:scale-110">{children}</div>
    </div>
  )
}

function MiniFeature({
  title,
  desc,
  tone,
}: {
  title: string
  desc: string
  tone: "blue" | "amber"
}) {
  const dot = tone === "amber" ? "bg-[#FFA500]" : "bg-[#004BAB]"
  return (
    <div className="rounded-3xl border bg-white p-5">
      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
        <p className="text-sm font-semibold">{title}</p>
      </div>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  )
}

interface InputProps {
  label: string
  placeholder?: string
  type?: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
}

function Input({ label, placeholder, type = "text", name, value, onChange, required }: InputProps) {
  return (
    <label className="grid gap-1">
      <span className="text-xs font-semibold text-slate-700">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="h-11 rounded-2xl border px-4 text-sm outline-none ring-0 focus:border-slate-400"
      />
    </label>
  )
}

interface TextareaProps {
  label: string
  placeholder?: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  required?: boolean
}

function Textarea({ label, placeholder, name, value, onChange, required }: TextareaProps) {
  return (
    <label className="grid gap-1">
      <span className="text-xs font-semibold text-slate-700">{label}</span>
      <textarea
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={4}
        className="rounded-2xl border px-4 py-3 text-sm outline-none focus:border-slate-400"
      />
    </label>
  )
}

interface SelectProps {
  label: string
  options: string[]
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  required?: boolean
}

function Select({ label, options, name, value, onChange, required }: SelectProps) {
  return (
    <label className="grid gap-1">
      <span className="text-xs font-semibold text-slate-700">{label}</span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="h-11 rounded-2xl border px-4 text-sm outline-none focus:border-slate-400"
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  )
}
