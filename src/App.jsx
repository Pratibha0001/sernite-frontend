import {Routes,Route} from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Home from './pages/Home'
import About from './pages/About'
import Industries from './pages/Industries'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Quote from './pages/Quote'
import Portfolio from './pages/Portfolio'
import CaseStudies from './pages/CaseStudies'
import Projects from './pages/Projects'
import Team from './pages/Team'
import Careers from './pages/Careers'
import Testimonials from './pages/Testimonials'
import FAQ from './pages/FAQ'
import ProjectDetail from './pages/ProjectDetail'
import Blog from './pages/Blog'
import BlogDetail from './pages/BlogDetail'
import Register from './pages/Register'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import StorageNotice from './components/StorageNotice'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Inquiries from './pages/Inquiries'
import NotFound from './pages/NotFound'
import WebDevelopment from './pages/services/WebDevelopment'
import SoftwareDevelopment from './pages/services/SoftwareDevelopment'
import MobileApps from './pages/services/MobileApps'
import AndroidApps from './pages/services/AndroidApps'
import IosApps from './pages/services/IosApps'
import CloudComputing from './pages/services/CloudComputing'
import AiMl from './pages/services/AiMl'
import UiUxDesign from './pages/services/UiUxDesign'
import Ecommerce from './pages/services/Ecommerce'
import CrmErp from './pages/services/CrmErp'
export default function App(){return <><Navbar/><StorageNotice/>
 <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/industries" element={<Industries/>}/>
  <Route path="/services" element={<Services/>}/>
  <Route path="/contact" element={<Contact/>}/>
  <Route path="/quote" element={<Quote/>}/>
  <Route path="/portfolio" element={<Portfolio/>}/>
  <Route path="/case-studies" element={<CaseStudies/>}/>
  <Route path="/projects" element={<Projects/>}/>
  <Route path="/team" element={<Team/>}/>
  <Route path="/careers" element={<Careers/>}/>
  <Route path="/testimonials" element={<Testimonials/>}/>
  <Route path="/faq" element={<FAQ/>}/>
  <Route path="/projects/:slug" element={<ProjectDetail/>}/>
  <Route path="/blog" element={<Blog/>}/>
  <Route path="/blog/:slug" element={<BlogDetail/>}/>
  <Route path="/register" element={<Register/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/forgot-password" element={<ForgotPassword/>}/>
  <Route path="/dashboard" element={<Dashboard/>}/>
  <Route path="/admin" element={<AdminDashboard/>}/>
  <Route path="/admin/inquiries" element={<Inquiries/>}/>
  <Route path="*" element={<NotFound/>}/>
  <Route path="/services/web" element={<WebDevelopment/>}/>
  <Route path="/services/software" element={<SoftwareDevelopment/>}/>
  <Route path="/services/mobile" element={<MobileApps/>}/>
  <Route path="/services/android" element={<AndroidApps/>}/>
  <Route path="/services/ios" element={<IosApps/>}/>
  <Route path="/services/cloud" element={<CloudComputing/>}/>
  <Route path="/services/ai-ml" element={<AiMl/>}/>
  <Route path="/services/ui-ux" element={<UiUxDesign/>}/>
  <Route path="/services/ecommerce" element={<Ecommerce/>}/>
  <Route path="/services/crm-erp" element={<CrmErp/>}/>
 </Routes>
 <Footer/></>}
