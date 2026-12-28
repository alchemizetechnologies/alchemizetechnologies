import Crm from "./Component/crm/crm.jsx";
import CrmDatabase from "./Component/crm/crmdatabase.jsx";
import CrmIntegration from "./Component/integrations/crmintegration.jsx";
import EmailMarketingGuide from "./Component/marketing/emailmarketingguide.jsx";
import EmailTemplateGuide from "./Component/marketing/emailtemplateguide.jsx";
import SalesEmailTemplate from "./Component/sales/salesemailtemplate.jsx";
import BestSalesForecasting from "./Component/sales/bestsalesforecasting.jsx";
import AutoResponseEmails from "./Component/marketing/autoresponseemails.jsx";
import ManualLeadScoring from "./Component/sales/manaulleadscoring.jsx";
import UserPermissions from "./Component/crm/userpermissions.jsx";
import SalesForecastingCrm from "./Component/crm/salesforecastingcrm.jsx";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./shared/Navbar.jsx";

const Onboarding = lazy(() => import("./Component/Resources/onboarding.jsx"));
const CustomerPlatformOnboarding = lazy(() => import("./Component/Resources/customerplatformonboarding.jsx"));
const MarketingHubOnboarding = lazy(() => import("./Component/Resources/marketinghubonboarding.jsx"));
const SalesHubOnboarding = lazy(() => import("./Component/Resources/saleshubonboarding.jsx"));
const ServiceHubOnboarding = lazy(() => import("./Component/Resources/servicehubonboarding.jsx"));
const PremiumSupport = lazy(() => import("./Component/Resources/premiumsupport.jsx"));
const ContactSales = lazy(() => import("./Component/Resources/contactsales.jsx"));
const CustomerSupport = lazy(() => import("./Component/customersupport.jsx"));
const HireSolutions = lazy(() => import("./Component/Resources/hiresolutions.jsx"));
const WebsiteTemplates = lazy(() => import("./Component/Resources/websitetemplates.jsx"));
const DeveloperTools = lazy(() => import("./Component/Resources/developertools.jsx"));
const MarketingPlaybook = lazy(() => import("./Component/Resources/marketingplaybook.jsx"));
const InboundMarketing = lazy(() => import("./Component/Resources/inboundmarketing.jsx"));
const AlchemizeBlogs = lazy(() => import("./Component/Resources/alchemizeblogs.jsx"));
const FreeCourses = lazy(() => import("./Component/Resources/freecourses.jsx"));
const AcademyCoursePages = lazy(() => import("./Component/Resources/academycoursepages.jsx"));
const ResourceLibrary = lazy(() => import("./Component/Resources/resourcelibrary.jsx"));
const FuelSolution = lazy(() => import("./Component/Resources/fuelsolution.jsx"));
const VisualComponent = lazy(() => import("./Component/Resources/visualcomponent.jsx"));
const AutomateNext = lazy(() => import("./Component/Resources/automatenext.jsx"));
const CustomWorkflowActions = lazy(() => import("./Component/Resources/customworkflowactions.jsx"));
const WebhooksJournal = lazy(() => import("./Component/Resources/webhooksjournal.jsx"));
const CustomObjects = lazy(() => import("./Component/Resources/customobjects.jsx"));
const AppCards = lazy(() => import("./Component/Resources/appcards.jsx"));
const ApiReference = lazy(() => import("./Component/Resources/apireference.jsx"));
const AgentTools = lazy(() => import("./Component/Resources/agenttools.jsx"));
const ShipIntelligent = lazy(() => import("./Component/Resources/shipintelligent.jsx"));
const ShipSolution = lazy(() => import("./Component/Resources/shipsolution.jsx"));
const ArtsAndEntertainment = lazy(() => import("./Component/Resources/artsandentertainment.jsx"));
const CustomerServiceThemes = lazy(() => import("./Component/Resources/customerservicethemes.jsx"));
const EcommerceThemes = lazy(() => import("./Component/Resources/ecommercethemes.jsx"));
const EventManagementThemes = lazy(() => import("./Component/Resources/eventmanagementthemes.jsx"));
const FinancialServicesThemes = lazy(() => import("./Component/Resources/financialservicesthemes.jsx"));
const CrmImplementationPartners = lazy(() => import("./Component/Resources/crmimplementation.jsx"));
const OnboardingPartners = lazy(() => import("./Component/Resources/onboardingpartners.jsx"));
const PlatformEnablementPartners = lazy(() => import("./Component/Resources/platformenablement.jsx"));
const CustomIntegrationPartners = lazy(() => import("./Component/Resources/customintegration.jsx"));
const DataMigrationPartners = lazy(() => import("./Component/Resources/datamigration.jsx"));
const SolutionsArchitectureDesignPartners = lazy(() => import("./Component/Resources/solutionsarchitecturedesign.jsx"));
const WebsiteDevelopmentPartners = lazy(() => import("./Component/Resources/websitedevelopment.jsx"));
const WebsiteDesignPartners = lazy(() => import("./Component/Resources/websitedesign.jsx"));
const CustomApiIntegrationsPartners = lazy(() => import("./Component/Resources/customapiintegrations.jsx"));
const AccountBasedMarketingPartners = lazy(() => import("./Component/Resources/accountbasedmarketing.jsx"));
const PaidAdvertisingPartners = lazy(() => import("./Component/Resources/paidadvertising.jsx"));
const FullInboundMarketingServicesPartners = lazy(() => import("./Component/Resources/fullinboundmarketingservices.jsx"));
const ContentCreationPartners = lazy(() => import("./Component/Resources/contentcreation.jsx"));
const SalesEnablementPartners = lazy(() => import("./Component/Resources/salesenablement.jsx"));
const EmailMarketingPartners = lazy(() => import("./Component/Resources/emailmarketing.jsx"));
const SalesCoachingAndTrainingPartners = lazy(() => import("./Component/Resources/salescoachingandtraining.jsx"));
const CustomerMarketingPartners = lazy(() => import("./Component/Resources/customermarketing.jsx"));
const SalesAndMarketingAlignmentPartners = lazy(() => import("./Component/Resources/salesandmarketingalignment.jsx"));
const SolutionPartner = lazy(() => import("./Component/Resources/solutionpartner.jsx"));
const TechnologyPartner = lazy(() => import("./Component/Resources/technologypartner.jsx"));
const AffiliatePartner = lazy(() => import("./Component/Resources/affiliatepartner.jsx"));
const EducationPartner = lazy(() => import("./Component/Resources/educationpartner.jsx"));
const StartupPartner = lazy(() => import("./Component/Resources/startuppartner.jsx"));
const AboutUs = lazy(() => import("./Component/About/aboutus.jsx"));
const Careers = lazy(() => import("./Component/About/careers.jsx"));
const ContactUs = lazy(() => import("./Component/About/contactus.jsx"));
const InvestorRelations = lazy(() => import("./Component/About/investorrelations.jsx"));
const ManagementTeam = lazy(() => import("./Component/About/managementteam.jsx"));

/* ================= MAIN COMPONENTS ================= */

import MarketingHub from "./Component/platform/Marketinghub";
const GenerateLeads = lazy(() => import("./Component/Solutions/generateleads.jsx"));
const AutomateMarketing = lazy(() => import("./Component/Solutions/automatemarketing.jsx"));
const QualifiedPipeline = lazy(() => import("./Component/Solutions/qualifiedpipeline.jsx"));
const CloseMoreDeals = lazy(() => import("./Component/Solutions/closemoredeals.jsx"));
const DriveRetention = lazy(() => import("./Component/Solutions/driveretention.jsx"));
const ScaleSupport = lazy(() => import("./Component/Solutions/scalesupport.jsx"));
const AIHelpDesk = lazy(() => import("./Component/Solutions/aihelpdesk.jsx"));
const CustomerServiceGuide = lazy(() => import("./Component/Solutions/customerserviceguide.jsx"));
const SetupHelpDesk = lazy(() => import("./Component/Solutions/setuphelpdesk.jsx"));
const CustomerLoyalitySurvey = lazy(() => import("./Component/Solutions/customerloyalitysurvey.jsx"));
const SuperchargingServiceHub = lazy(() => import("./Component/Solutions/superchargingservicehub.jsx"));
const OrganizeCustomerData = lazy(() => import("./Component/Solutions/organizecustomerdata.jsx"));
const FindReachCustomers = lazy(() => import("./Component/Solutions/findreachcustomers.jsx"));
const GrowSales = lazy(() => import("./Component/Solutions/growsales.jsx"));
const AutomationCourse = lazy(() => import("./Component/Solutions/automationcourse.jsx"));
const AutomationBlueprints = lazy(() => import("./Component/Solutions/automationblueprints.jsx"));
const AIContentStrategy = lazy(() => import("./Component/Solutions/aicontentstrategy.jsx"));
const MarketingQualifiedLeads = lazy(() => import("./Component/Solutions/marketingqualifiedleads.jsx"));
const ImproveLeadQuality = lazy(() => import("./Component/Solutions/improveleadquality.jsx"));
const AudienceTargeting = lazy(() => import("./Component/Solutions/audiencetargeting.jsx"));
import SalesHub from "./Component/platform/SalesHub";
import ServiceHub from "./Component/platform/ServiceHub";
import KnowledgeBaseBeta from "./Component/service/knowledgebasebeta.jsx";
import CustomerPortal from "./Component/crm/customerportal.jsx";
import SetupCustomerPortal from "./Component/crm/setupcustomerportal.jsx";
import AccessCustomerPortal from "./Component/crm/accesscustomerportal.jsx";
import KnowledgeBaseSoftware from "./Component/service/knowledgebasesoftware.jsx";
import KnowledgeBaseArticles from "./Component/service/knowledgebasearticles.jsx";
import KnowledgeBaseTutorials from "./Component/service/knowledgebasetutorials.jsx";
import CreateManageKnowledgeBase from "./Component/service/create&manageknowledgebase.jsx";
import FullyIntegratedSmartCrm from "./Component/crm/fullyintegratedsmartcrm.jsx";
import DealProgression from "./Component/sales/dealprogression.jsx";
import AIContentWriter from "./Component/content/aicontentwriter.jsx";
import ChatbotBuilder from "./Component/agents/chatbotbuilder.jsx";
import EmailTemplates from "./Component/marketing/emailtemplates.jsx";
import LiveChat from "./Component/service/livechat.jsx";
import ChatbotMarketers from "./Component/agents/chatbotmarketers.jsx";
import CreateBot from "./Component/agents/createbot.jsx";
import BlogIdeaGenerator from "./Component/content/blogideagenerator.jsx";
import ContentMarketingCourse from "./Component/content/contentmarketingcourse.jsx";
import FreeContentResources from "./Component/content/freecontentresources.jsx";
import MobileApp from "./Component/platform/mobileapp.jsx";
import ConversationCalling from "./Component/service/conversationcalling.jsx";
import TaskActivities from "./Component/workflows/task&activities.jsx";
import IncreaseProductivity from "./Component/workflows/increaseproductivity.jsx";
import TaskManagementGuide from "./Component/workflows/taskmanagementguide.jsx";
import TaskManagementTools from "./Component/workflows/taskmanagementtools.jsx";
import Deals from "./Component/sales/deals.jsx";
import DataSync from "./Component/data/datasync.jsx";
import WhatDataSync from "./Component/data/whatdatasync.jsx";
import DataTraining from "./Component/data/datatraining.jsx";
import UserManagement from "./Component/crm/usermanagement.jsx";
import GuideSalesPipeline from "./Component/sales/guidesalespipeline.jsx";
import PipelineFull from "./Component/sales/pipelinefull.jsx";
import CrmImport from "./Component/crm/crmimport.jsx";
import ThirdPartyIntegration from "./Component/integrations/thirdpartyintegration.jsx";
import TechnicalConsultant from "./Component/integrations/technicalconsultant.jsx";
import ApiEndpoints from "./Component/integrations/apiendpoints.jsx";
import ContactManagement from "./Component/crm/contactmanagement.jsx";
import CreateContacts from "./Component/crm/createcontacts.jsx";
import ContactDatabase from "./Component/crm/contactdatabase.jsx";
import GuideContactManagement from "./Component/crm/guidecontactmanagement.jsx";
import CustomerSuccessWorkspace from "./Component/service/customersuccessworkspace.jsx";
import FeedbackManagement from "./Component/service/feedbackmanagement.jsx";
import FeedbackStrategy from "./Component/service/feedbackstrategy.jsx";
import CustomerFeedback from "./Component/service/customerfeedback.jsx";
import CustomerSatisfactionSurvey from "./Component/service/customersatisfactionsurvey.jsx";
import CustomerSuccess from "./Component/service/customersuccess.jsx";
import CustomerSuccessMetrics from "./Component/analytics/customersuccessmetrics.jsx";
import ScailingCustomerSuccess from "./Component/service/scailingcustomersuccess.jsx";
import ServiceAnalytics from "./Component/analytics/serviceanalytics.jsx";
import AutomatedCustomerService from "./Component/service/automatedcustomerservice.jsx";
import WorkflowAutomation from "./Component/workflows/workflowautomation.jsx";
import CustomerExperienceAnalytics from "./Component/analytics/customerexperienceanalytics.jsx";
import ServiceReports from "./Component/analytics/servicereports.jsx";
import MetricsSaas from "./Component/analytics/metricssaas.jsx";
import SlaManagement from "./Component/service/slamanagement.jsx";
import DeskWorkspace from "./Component/service/deskworkspace.jsx";
import HelpDesk from "./Component/service/helpdesk.jsx";
import KeysHelpDesk from "./Component/service/keyshelpdesk.jsx";
import OmnichannelCom from "./Component/service/omnichannelcom.jsx";
import Omnichannel from "./Component/service/omnichannel.jsx";
import DiscoverMessaging from "./Component/service/discovermessaging.jsx";
import ConnectChannels from "./Component/integrations/connectchannels.jsx";
import HelpDeskTool from "./Component/service/helpdesktool.jsx";
import ContentHub from "./Component/platform/ContentHub";
import ScalableCMS from "./Component/content/scalablecms.jsx";
import VideoMarketing from "./Component/content/videomarketing.jsx";
import VideoTipsData from "./Component/data/videotipsdata.jsx";
import OptimizeVideos from "./Component/content/optimizevideos.jsx";
import LeadGenerationResources from "./Component/sales/leadgenerationresources.jsx";
import CMSTraining from "./Component/content/cmstraining.jsx";
import DeveloperQuickStartGuide from "./Component/integrations/developerquickstartguide.jsx";
import LandingPages from "./Component/content/landingpages.jsx";
import AIBlogWriter from "./Component/content/aiblogwriter.jsx";
import WriteBlogGuide from "./Component/content/writeblogguide.jsx";
import IncreaseOrganicTraffic from "./Component/marketing/increaseorganictraffic.jsx";
import UltimateGuideLP from "./Component/content/ultimateguidelp.jsx";
import BestELPEx from "./Component/marketing/bestelpex.jsx";

import ContentAgent from "./Component/agents/contentagent.jsx";
import Ads from "./Component/marketing/ads";
import FormShortening from "./Component/marketing/formshortening";
import SocialMediaManagement from "./Component/Social Media/socialmediamanagement";
const ConnectAccount = lazy(() => import("./Component/Social Media/connectaccount.jsx"));
const AIContentStudio = lazy(() => import("./Component/Social Media/aicontentstudio.jsx"));
const ContentCalendar = lazy(() => import("./Component/Social Media/contentcalendar.jsx"));
const ContentPublishing = lazy(() => import("./Component/Social Media/contentpublishing.jsx"));
const CampaignManager = lazy(() => import("./Component/Social Media/campaignmanager.jsx"));
const AIOptimization = lazy(() => import("./Component/Social Media/aioptimization.jsx"));
const LeadCapture = lazy(() => import("./Component/Social Media/leadcapture.jsx"));
const SocialMonitoring = lazy(() => import("./Component/Social Media/socialmonitoring.jsx"));
const SocialAnalytics = lazy(() => import("./Component/Social Media/analytics.jsx"));

import DataHub from "./Component/platform/DataHub";
import Automation from "./Component/workflows/automation.jsx";
import ProgrammableAutomation from "./Component/workflows/programmableautomation.jsx";
import SetupProgrammableAutomation from "./Component/workflows/setupprogrammableautomation.jsx";
import DataStudio from "./Component/data/datastudio.jsx";
import CloudStorageData from "./Component/data/cloudstoragedata.jsx";
import DataSharing from "./Component/data/datasharing.jsx";
import WhyIntegrate from "./Component/integrations/whyintegrate.jsx";
import DataQualityOverview from "./Component/data/dataqualityoverview.jsx";
import DataClean from "./Component/data/dataclean.jsx";
import FormattingData from "./Component/data/formattingdata.jsx";
import RevenueHub from "./Component/platform/RevenueHub";
import SmartCrm from "./Component/platform/SmartCrm";
import AgentHub from "./Component/platform/AgentHub";
const AgentBuilder = lazy(() => import("./Component/agents/agentbuider.jsx"));
const CampaignAgent = lazy(() => import("./Component/agents/campaignagent.jsx"));
import SmallBuisness from "./Component/platform/Small Buisness";
import AlchemizeCustomerPlatform from "./Component/platform/AlchemizeCustomerPlatform";
import AEO from "./Component/platform/AEO";
const AeoGuide = lazy(() => import("./Component/marketing/aeoguide.jsx"));
const AeoCaseStudy = lazy(() => import("./Component/marketing/aeocasestudy.jsx"));
const CompareAeoTools = lazy(() => import("./Component/marketing/compareaeotools.jsx"));
const AiSearchGrader = lazy(() => import("./Component/marketing/aisearchgrader.jsx"));
const StateOfAeo = lazy(() => import("./Component/marketing/stateofaeo.jsx"));
const RankOnAnswerEngines = lazy(() => import("./Component/marketing/rankonanswerengines.jsx"));
const ContextEngineering = lazy(() => import("./Component/agents/contextengineering.jsx"));

/* ================= SALES REPORTING ================= */

import SalesMethodologyScoring from "./Component/sales/sales methodology scoring.jsx";
import SalesAnalyticsReport from "./Component/analytics/sales analytics report.jsx";
import ReportingCertification from "./Component/analytics/reporting certification.jsx";
import CreateSalesReports from "./Component/analytics/CreateSalesReports.jsx";
import SalesReportingResources from "./Component/analytics/sales reporting resources.jsx";

/* ================= CONVERSATION INTELLIGENCE ================= */

import ConversationIntelligence from "./Component/sales/ConversationIntelligence.jsx";
import AppMarketplace from "./Component/integrations/appmarketplace.jsx";
import AcademyCourse from "./Component/content/academycourse.jsx";
import CustomerServiceMetrics from "./Component/analytics/customerservicemetrics.jsx";

/* ================= FORECASTING SOFTWARE ================= */

import ForecastingSoftware from "./Component/sales/forecastingsoftware.jsx";
import UltimateGuideSalesForecasting from "./Component/sales/ultimateguidesalesforecasting.jsx";
import SalesReportingDashboard from "./Component/analytics/salesreportingdashboard.jsx";
import SalesPipelineVisibility from "./Component/sales/salespipelinevisibility.jsx";
/* ================= LAZY LOADED COMPONENTS ================= */

const AudienceSegments = lazy(() =>
  import("./Component/marketing/audiencesegment")
);

const ProspectingAgent = lazy(() =>
  import("./Component/agents/prospectingagent.jsx")
);

const LeadManagement = lazy(() =>
  import("./Component/sales/leadmanagement")
);

const FreeMeetingScheduler = lazy(() =>
  import("./Component/sales/freemeetingscheduler")
);

const FreeEmailTracking = lazy(() =>
  import("./Component/marketing/freeemailtracking")
);

const SalesAutomation = lazy(() =>
  import("./Component/workflows/salesautomation")
);

const BuyingIntent = lazy(() =>
  import("./Component/sales/buyingintent")
);

const BuyingGroups = lazy(() =>
  import("./Component/sales/buyinggroups")
);

const CallTracking = lazy(() =>
  import("./Component/sales/calltracking")
);

const CallIntegrations = lazy(() =>
  import("./Component/integrations/callintegrations")
);

const CallPreparations = lazy(() =>
  import("./Component/sales/callpreparations")
);

const SalesProspecting = lazy(() =>
  import("./Component/sales/salesprospecting")
);

const MeetingPrep = lazy(() =>
  import("./Component/sales/meetingprep")
);

const TeamBookingLinks = lazy(() =>
  import("./Component/revenue/bokkinglinks")
);

const CalendarConnection = lazy(() =>
  import("./Component/integrations/calendarconection")
);

const SalesExtensions = lazy(() =>
  import("./Component/sales/salesextensions")
);

const DealScoring = lazy(() =>
  import("./Component/sales/dealscoring")
);

const DealPipeline = lazy(() =>
  import("./Component/sales/dealpipeline")
);

const AIGuidedSelling = lazy(() =>
  import("./Component/sales/aiguidedselling")
);

const SalesTrendReport = lazy(() =>
  import("./Component/analytics/salestrendreport")
);

const SalesHubAcademy = lazy(() =>
  import("./Component/sales/saleshubacademy")
);

const ProspectingCourse = lazy(() =>
  import("./Component/sales/prospectingcourse")
);

const Notetaker = lazy(() =>
  import("./Component/sales/notetaker")
);

const Playbooks = lazy(() =>
  import("./Component/sales/playbooks")
);

const DocumentLibrary = lazy(() =>
  import("./Component/content/documentlibrary")
);

const SalesDocumentArticle = lazy(() =>
  import("./Component/sales/salesdocumentarticle")
);

const SalesHubContentTools = lazy(() =>
  import("./Component/sales/saleshubcontenttools")
);

const DealPlans = lazy(() =>
  import("./Component/sales/dealplans")
);

const ClosePlanWorkflow = lazy(() =>
  import("./Component/workflows/closeplanworkflow")
);

const CpqRevenueHub = lazy(() =>
  import("./Component/revenue/cpqrevenuehub")
);

const CpqSetupGuide = lazy(() =>
  import("./Component/revenue/cpqsetupguide")
);

const PricingProduct = lazy(() =>
  import("./Component/revenue/pricingproduct")
);

const HubPricing = lazy(() =>
  import("./Component/revenue/pricing.jsx")
);

const QuoteTracking = lazy(() =>
  import("./Component/revenue/quotetracking")
);

const Invoices = lazy(() =>
  import("./Component/revenue/invoices.jsx")
);

const ProductLibrary = lazy(() =>
  import("./Component/revenue/productlibrary")
);

const CreateShareQuotes = lazy(() =>
  import("./Component/revenue/cretae and share quote")
);

const QuoteApprovals = lazy(() =>
  import("./Component/workflows/approvals")
);

const Payments = lazy(() => import("./Component/revenue/payments.jsx"));
const RevenueReporting = lazy(() => import("./Component/revenue/revenuereporting.jsx"));
const ExternalRevenue = lazy(() => import("./Component/revenue/externalrevenue.jsx"));
const RevenueAgent = lazy(() => import("./Component/agents/revenueagent.jsx"));
const McpConnectors = lazy(() => import("./Component/integrations/mcpconnectors.jsx"));
import PaymentsHallOfFame from "./Component/revenue/paymentshalloffame.jsx";
import PaymentProcessingPricing from "./Component/revenue/paymentprocessingpricing.jsx";
import SetupPayments from "./Component/revenue/setuppayments.jsx";

const PaymentLinks = lazy(() =>
  import("./Component/revenue/paymentlinks")
);

const CpqSoftware = lazy(() => import("./Component/revenue/cpqsoftware.jsx"));
const Contracts = lazy(() => import("./Component/revenue/contracts.jsx"));
const SubscriptionBilling = lazy(() => import("./Component/revenue/subscriptionbilling.jsx"));
const BillingModel = lazy(() => import("./Component/revenue/billingmodel.jsx"));
const BillingSoftware = lazy(() => import("./Component/revenue/billingsoftware.jsx"));

const QuoteSoftware = lazy(() =>
  import("./Component/revenue/quotesoftware.jsx")
);

const SetupPaymentLinks = lazy(() =>
  import("./Component/revenue/setup payment links")
);

const SmootherPaymentExperience = lazy(() =>
  import("./Component/revenue/smoother payment experience")
);

const PaymentGuide = lazy(() =>
  import("./Component/revenue/paymentguide")
);

const InvoicingProcess = lazy(() =>
  import("./Component/revenue/invoicingprocess")
);

const SetupInvoices = lazy(() =>
  import("./Component/revenue/setupinvoices")
);

const PersonalOutreach = lazy(() =>
  import("./Component/marketing/personaloutreach")
);

const DataAgent = lazy(() =>
  import("./Component/agents/DataAgent.jsx")
);

const EnrichContact = lazy(() =>
  import("./Component/crm/enrichcontact")
);

const CaptureQualifyLeads = lazy(() =>
  import("./Component/sales/capturequalityleads")
);

const CustomerAgent = lazy(() =>
  import("./Component/agents/customeragent.jsx")
);

const BreezeAssistant = lazy(() =>
  import("./Component/agents/breezeassistant.jsx")
);

const NurtureAgent = lazy(() =>
  import("./Component/agents/nurtureagent.jsx")
);

const AIPoweredEmails = lazy(() =>
  import("./Component/marketing/aipoweredemails")
);

const MobileMessaging = lazy(() =>
  import("./Component/service/mobilemessaging")
);

const MobileMarketingGuide = lazy(() =>
  import("./Component/marketing/mobilemarketingguide")
);

const LookalikeLists = lazy(() =>
  import("./Component/marketing/lookalike")
);

const CustomerSegmentation = lazy(() =>
  import("./Component/crm/customersegmentation")
);

const CreateAndUseList = lazy(() =>
  import("./Component/crm/createanduselist")
);

const TipsFindingAudience = lazy(() =>
  import("./Component/marketing/tipsfindingaudience")
);

const Personalization = lazy(() =>
  import("./Component/marketing/personalization")
);

const GuidePersonalizationApp = lazy(() =>
  import("./Component/marketing/guidepersonalizationapp")
);

const ContentVariants = lazy(() =>
  import("./Component/content/contentvariants")
);

const LoopMarketing = lazy(() =>
  import("./Component/marketing/loopmarketing")
);

const MarketingStudio = lazy(() =>
  import("./Component/marketing/marketingstudio")
);

const MarketingAnalytics = lazy(() =>
  import("./Component/analytics/marketinganalytics")
);

const WebAnalytics = lazy(() =>
  import("./Component/analytics/webanalytics")
);

const CampaignReports = lazy(() =>
  import("./Component/analytics/campaighnreports")
);

const DashboardReporting = lazy(() =>
  import("./Component/analytics/dashboardreporting.jsx")
);

const DashboardPage = lazy(() =>
  import("./pages/dashboard/Dashboard.jsx")
);

const MarketingReports = lazy(() =>
  import("./Component/analytics/marketingreports")
);

const AdvancedMarketingReport = lazy(() =>
  import("./Component/analytics/advancedmarketingreport")
);

const Pathfinder = lazy(() =>
  import("./Component/marketing/pathfinder")
);
const DemoPage = lazy(() => import("./Component/demostartfree/demo.jsx"));
const StartFreePage = lazy(() => import("./Component/demostartfree/startfree.jsx"));
const Trial14Page = lazy(() => import("./Component/demostartfree/14daytrial.jsx"));

/* ================= MAIN APP ================= */

function AppLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Suspense
        fallback={
          <div
            style={{
              minHeight: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              color: "#213343"
            }}
          >
            Loading page...
          </div>
        }
      >

        <Routes>
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/signup" element={<StartFreePage />} />
          <Route path="/14daytrial" element={<Trial14Page />} />
          <Route path="/contact-sales" element={<ContactSales />} />
          <Route path="/contact" element={<ContactSales />} />
          <Route element={<AppLayout />}>

          {/* ================= MAIN HUBS ================= */}

          <Route path="/customer-support" element={<CustomerSupport />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/investor-relations" element={<InvestorRelations />} />
          <Route path="/management-team" element={<ManagementTeam />} />
          <Route path="/" element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
           <Route path="/onboarding" element={<Onboarding />} />
           <Route path="/customerplatformonboarding" element={<CustomerPlatformOnboarding />} />
           <Route path="/marketinghubonboarding" element={<MarketingHubOnboarding />} />
           <Route path="/saleshubonboarding" element={<SalesHubOnboarding />} />
           <Route path="/servicehubonboarding" element={<ServiceHubOnboarding />} />
           <Route path="/premium-support" element={<PremiumSupport />} />
           <Route path="/hire-a-solution-partner" element={<HireSolutions />} />
           <Route path="/websitetemplates" element={<WebsiteTemplates />} />
           <Route path="/websitetemplates/artsandentertainment" element={<ArtsAndEntertainment />} />
           <Route path="/websitetemplates/customerservicethemes" element={<CustomerServiceThemes />} />
           <Route path="/websitetemplates/ecommercethemes" element={<EcommerceThemes />} />
           <Route path="/websitetemplates/eventmanagementthemes" element={<EventManagementThemes />} />
           <Route path="/websitetemplates/financialservicesthemes" element={<FinancialServicesThemes />} />
           <Route path="/developertools" element={<DeveloperTools />} />
            <Route path="/marketingplaybook" element={<MarketingPlaybook />} />
            <Route path="/inboundmarketing" element={<InboundMarketing />} />
            <Route path="/alchemizeblogs" element={<AlchemizeBlogs />} />
            <Route path="/freecourses/:courseId" element={<AcademyCoursePages />} />
            <Route path="/freecourses" element={<FreeCourses />} />
            <Route path="/resourcelibrary" element={<ResourceLibrary />} />
           <Route path="/fuelsolution" element={<FuelSolution />} />
           <Route path="/visualcomponent" element={<VisualComponent />} />
           <Route path="/automatenext" element={<AutomateNext />} />
           <Route path="/customworkflowactions" element={<CustomWorkflowActions />} />
           <Route path="/webhooksjournal" element={<WebhooksJournal />} />
           <Route path="/customobjects" element={<CustomObjects />} />
           <Route path="/appcards" element={<AppCards />} />
           <Route path="/apireference" element={<ApiReference />} />
           <Route path="/agenttools" element={<AgentTools />} />
           <Route path="/shipintelligent" element={<ShipIntelligent />} />
           <Route path="/shipsolution" element={<ShipSolution />} />
           <Route path="/partners/crmimplementation" element={<CrmImplementationPartners />} />
           <Route path="/partners/onboarding" element={<OnboardingPartners />} />
           <Route path="/partners/platformenablement" element={<PlatformEnablementPartners />} />
           <Route path="/partners/customintegration" element={<CustomIntegrationPartners />} />
           <Route path="/partners/datamigration" element={<DataMigrationPartners />} />
           <Route path="/partners/solutionsarchitecturedesign" element={<SolutionsArchitectureDesignPartners />} />
           <Route path="/partners/websitedevelopment" element={<WebsiteDevelopmentPartners />} />
           <Route path="/partners/websitedesign" element={<WebsiteDesignPartners />} />
           <Route path="/partners/customapiintegrations" element={<CustomApiIntegrationsPartners />} />
           <Route path="/partners/accountbasedmarketing" element={<AccountBasedMarketingPartners />} />
           <Route path="/partners/paidadvertising" element={<PaidAdvertisingPartners />} />
           <Route path="/partners/fullinboundmarketingservices" element={<FullInboundMarketingServicesPartners />} />
           <Route path="/partners/contentcreation" element={<ContentCreationPartners />} />
           <Route path="/partners/salesenablement" element={<SalesEnablementPartners />} />
           <Route path="/partners/emailmarketing" element={<EmailMarketingPartners />} />
           <Route path="/partners/salescoachingandtraining" element={<SalesCoachingAndTrainingPartners />} />
           <Route path="/partners/customermarketing" element={<CustomerMarketingPartners />} />
           <Route path="/partners/salesandmarketingalignment" element={<SalesAndMarketingAlignmentPartners />} />
           <Route path="/solution-partner-program" element={<SolutionPartner />} />
           <Route path="/technology-partner-program" element={<TechnologyPartner />} />
           <Route path="/affiliate-partner-program" element={<AffiliatePartner />} />
           <Route path="/education-partner-program" element={<EducationPartner />} />
           <Route path="/startup-partner-program" element={<StartupPartner />} />

          <Route path="/marketing" element={<MarketingHub />} />
          <Route path="/generateleads" element={<GenerateLeads />} />
          <Route path="/automatemarketing" element={<AutomateMarketing />} />
          <Route path="/qualifiedpipeline" element={<QualifiedPipeline />} />
          <Route path="/closemoredeals" element={<CloseMoreDeals />} />
           <Route path="/automationcourse" element={<AutomationCourse />} />
           <Route path="/automationblueprints" element={<AutomationBlueprints />} />
           <Route path="/aicontentstrategy" element={<AIContentStrategy />} />
          <Route path="/marketingqualifiedleads" element={<MarketingQualifiedLeads />} />
          <Route path="/improveleadquality" element={<ImproveLeadQuality />} />
          <Route path="/audiencetargeting" element={<AudienceTargeting />} />

          <Route path="/sales" element={<SalesHub />} />

          <Route path="/service" element={<ServiceHub />} />
          <Route path="/driveretention" element={<DriveRetention />} />
          <Route path="/scalesupport" element={<ScaleSupport />} />
           <Route path="/aihelpdesk" element={<AIHelpDesk />} />
           <Route path="/customerserviceguide" element={<CustomerServiceGuide />} />
           <Route path="/setuphelpdesk" element={<SetupHelpDesk />} />
           <Route path="/customerloyalitysurvey" element={<CustomerLoyalitySurvey />} />
           <Route path="/superchargingservicehub" element={<SuperchargingServiceHub />} />
           <Route path="/organizecustomerdata" element={<OrganizeCustomerData />} />
           <Route path="/findreachcustomers" element={<FindReachCustomers />} />
           <Route path="/growsales" element={<GrowSales />} />
          <Route path="/knowledgebasebeta" element={<KnowledgeBaseBeta />} />
          <Route path="/customerportal" element={<CustomerPortal />} />
          <Route path="/setupcustomerportal" element={<SetupCustomerPortal />} />
          <Route path="/accesscustomerportal" element={<AccessCustomerPortal />} />
          <Route path="/knowledgebasesoftware" element={<KnowledgeBaseSoftware />} />
          <Route path="/knowledgebasearticles" element={<KnowledgeBaseArticles />} />
          <Route path="/knowledgebasetutorials" element={<KnowledgeBaseTutorials />} />
          <Route path="/create-manage-knowledge-base" element={<CreateManageKnowledgeBase />} />
          <Route path="/fullyintegratedsmartcrm" element={<FullyIntegratedSmartCrm />} />
          <Route path="/aicontentwriter" element={<AIContentWriter />} />
          <Route path="/chatbotbuilder" element={<ChatbotBuilder />} />
          <Route path="/emailtemplates" element={<EmailTemplates />} />
          <Route path="/livechat" element={<LiveChat />} />
          <Route path="/chatbotmarketers" element={<ChatbotMarketers />} />
          <Route path="/createbot" element={<CreateBot />} />
          <Route path="/blogideagenerator" element={<BlogIdeaGenerator />} />
          <Route path="/contentmarketingcourse" element={<ContentMarketingCourse />} />
          <Route path="/freecontentresources" element={<FreeContentResources />} />
          <Route path="/mobileapp" element={<MobileApp />} />
          <Route path="/conversationcalling" element={<ConversationCalling />} />
          <Route path="/task-activities" element={<TaskActivities />} />
          <Route path="/increaseproductivity" element={<IncreaseProductivity />} />
          <Route path="/taskmanagementguide" element={<TaskManagementGuide />} />
          <Route path="/taskmanagementtools" element={<TaskManagementTools />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/datasync" element={<DataSync />} />
          <Route path="/whatdatasync" element={<WhatDataSync />} />
          <Route path="/datatraining" element={<DataTraining />} />
          <Route path="/usermanagement" element={<UserManagement />} />
          <Route path="/guidesalespipeline" element={<GuideSalesPipeline />} />
          <Route path="/pipelinefull" element={<PipelineFull />} />
          <Route path="/crmimport" element={<CrmImport />} />
          <Route path="/thirdpartyintegration" element={<ThirdPartyIntegration />} />
          <Route path="/technicalconsultant" element={<TechnicalConsultant />} />
          <Route path="/apiendpoints" element={<ApiEndpoints />} />
          <Route path="/contactmanagement" element={<ContactManagement />} />
           <Route path="/createcontacts" element={<CreateContacts />} />
           <Route path="/contactdatabase" element={<ContactDatabase />} />
           <Route path="/guidecontactmanagement" element={<GuideContactManagement />} />
          <Route path="/customersuccessworkspace" element={<CustomerSuccessWorkspace />} />
          <Route path="/feedbackmanagement" element={<FeedbackManagement />} />
          <Route path="/feedbackstrategy" element={<FeedbackStrategy />} />
          <Route path="/customerfeedback" element={<CustomerFeedback />} />
          <Route path="/customersatisfactionsurvey" element={<CustomerSatisfactionSurvey />} />
          <Route path="/customersuccess" element={<CustomerSuccess />} />
          <Route path="/customersuccessmetrics" element={<CustomerSuccessMetrics />} />
          <Route path="/scailingcustomersuccess" element={<ScailingCustomerSuccess />} />
          <Route path="/slamanagement" element={<SlaManagement />} />
          <Route path="/serviceanalytics" element={<ServiceAnalytics />} />
          <Route path="/automatedcustomerservice" element={<AutomatedCustomerService />} />
          <Route path="/workflowautomation" element={<WorkflowAutomation />} />
          <Route path="/customerexperienceanalytics" element={<CustomerExperienceAnalytics />} />
          <Route path="/servicereports" element={<ServiceReports />} />
          <Route path="/metricssaas" element={<MetricsSaas />} />
          <Route path="/omnichannelcom" element={<OmnichannelCom />} />
          <Route path="/omnichannel" element={<Omnichannel />} />
          <Route path="/discovermessaging" element={<DiscoverMessaging />} />
          <Route path="/connectchannels" element={<ConnectChannels />} />

          <Route path="/deskworkspace" element={<DeskWorkspace />} />
          <Route path="/helpdesk" element={<HelpDesk />} />
          <Route path="/keyshelpdesk" element={<KeysHelpDesk />} />
          <Route path="/helpdesktool" element={<HelpDeskTool />} />

          <Route path="/content" element={<ContentHub />} />
          <Route path="/scalablecms" element={<ScalableCMS />} />
          <Route path="/videomarketing" element={<VideoMarketing />} />
          <Route path="/videotips-data" element={<VideoTipsData />} />
          <Route path="/optimizevideos" element={<OptimizeVideos />} />
          <Route path="/leadgenerationresources" element={<LeadGenerationResources />} />
          <Route path="/cmstraining" element={<CMSTraining />} />
          <Route path="/developerquickstartguide" element={<DeveloperQuickStartGuide />} />
          <Route path="/landingpages" element={<LandingPages />} />
          <Route path="/aiblogwriter" element={<AIBlogWriter />} />
          <Route path="/writeblogguide" element={<WriteBlogGuide />} />
          <Route path="/increaseorganictraffic" element={<IncreaseOrganicTraffic />} />
          <Route path="/ultimateguidelp" element={<UltimateGuideLP />} />
          <Route path="/bestelpex" element={<BestELPEx />} />

          <Route path="/data" element={<DataHub />} />
          <Route path="/automation" element={<Automation />} />
           <Route path="/programmableautomation" element={<ProgrammableAutomation />} />
           <Route path="/setupprogrammableautomation" element={<SetupProgrammableAutomation />} />
          <Route path="/datastudio" element={<DataStudio />} />
          <Route path="/cloudstoragedata" element={<CloudStorageData />} />
          <Route path="/datasharing" element={<DataSharing />} />
          <Route path="/whyintegrate" element={<WhyIntegrate />} />
          <Route path="/dataqualityoverview" element={<DataQualityOverview />} />
          <Route path="/dataclean" element={<DataClean />} />
          <Route path="/formattingdata" element={<FormattingData />} />

          <Route path="/revenue" element={<RevenueHub />} />
          <Route path="/revenuereporting" element={<RevenueReporting />} />
          <Route path="/externalrevenue" element={<ExternalRevenue />} />
          <Route path="/revenueagent" element={<RevenueAgent />} />
          <Route path="/mcpconnectors" element={<McpConnectors />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/payments-hall-of-fame" element={<PaymentsHallOfFame />} />
          <Route path="/payment-processing-pricing" element={<PaymentProcessingPricing />} />
          <Route path="/setup-payments" element={<SetupPayments />} />
          <Route path="/quote-software" element={<QuoteSoftware />} />
          <Route path="/cpqsoftware" element={<CpqSoftware />} />
          <Route path="/contracts" element={<Contracts />} />
          <Route path="/subscriptionbilling" element={<SubscriptionBilling />} />
          <Route path="/billingmodel" element={<BillingModel />} />
          <Route path="/billingsoftware" element={<BillingSoftware />} />

          <Route path="/smartcrm" element={<SmartCrm />} />

          <Route path="/agent" element={<AgentHub />} />
          <Route path="/agent-builder" element={<AgentBuilder />} />
          <Route path="/campaign-agent" element={<CampaignAgent />} />

          <Route
            path="/smallbuisness"
            element={<SmallBuisness />}
          />

          <Route
            path="/customerplatform"
            element={<AlchemizeCustomerPlatform />}
          />

          <Route path="/aeo" element={<AEO />} />
          <Route path="/aeo-guide" element={<AeoGuide />} />
          <Route path="/aeo-case-study" element={<AeoCaseStudy />} />
          <Route path="/compare-aeo-tools" element={<CompareAeoTools />} />
          <Route path="/ai-search-grader" element={<AiSearchGrader />} />
          <Route path="/state-of-aeo" element={<StateOfAeo />} />
          <Route path="/rank-on-answer-engines" element={<RankOnAnswerEngines />} />
          <Route path="/context-engineering" element={<ContextEngineering />} />

          {/* ================= MARKETING HUB ================= */}

          <Route
            path="/content-agent"
            element={<ContentAgent />}
          />

          <Route path="/ads" element={<Ads />} />

          <Route
            path="/form-shortening"
            element={<FormShortening />}
          />

          <Route
            path="/social-media-management"
            element={<SocialMediaManagement />}
          />

          <Route path="/connect-account" element={<ConnectAccount />} />
          <Route path="/ai-content-studio" element={<AIContentStudio />} />
          <Route path="/content-calendar" element={<ContentCalendar />} />
          <Route path="/content-publishing" element={<ContentPublishing />} />
          <Route path="/campaign-manager" element={<CampaignManager />} />
          <Route path="/ai-optimization" element={<AIOptimization />} />
          <Route path="/lead-capture" element={<LeadCapture />} />
          <Route path="/social-monitoring" element={<SocialMonitoring />} />
          <Route path="/analytics" element={<SocialAnalytics />} />

          <Route
            path="/nurture-agent"
            element={<NurtureAgent />}
          />

          <Route
            path="/ai-powered-emails"
            element={<AIPoweredEmails />}
          />

          <Route
            path="/mobile-messaging"
            element={<MobileMessaging />}
          />

          <Route
            path="/mobile-marketing-guide"
            element={<MobileMarketingGuide />}
          />

          <Route
            path="/lookalike-lists"
            element={<LookalikeLists />}
          />

          <Route
            path="/customer-segmentation"
            element={<CustomerSegmentation />}
          />

          <Route
            path="/create-and-use-lists"
            element={<CreateAndUseList />}
          />

          <Route
            path="/tips-finding-audience"
            element={<TipsFindingAudience />}
          />

          <Route
            path="/personalization"
            element={<Personalization />}
          />

          <Route
            path="/personalization-app-guide"
            element={<GuidePersonalizationApp />}
          />

          <Route
            path="/content-personalization-variants"
            element={<ContentVariants />}
          />

          <Route
            path="/loop-marketing"
            element={<LoopMarketing />}
          />

          <Route
            path="/marketing-studio"
            element={<MarketingStudio />}
          />

          <Route
            path="/marketing-analytics"
            element={<MarketingAnalytics />}
          />

          <Route
            path="/web-analytics"
            element={<WebAnalytics />}
          />

          <Route
            path="/campaign-reports"
            element={<CampaignReports />}
          />

          <Route
            path="/dashboard-reporting"
            element={<DashboardReporting />}
          />

          <Route
            path="/marketing-reports"
            element={<MarketingReports />}
          />

          <Route
            path="/advanced-marketing-reporting"
            element={<AdvancedMarketingReport />}
          />

          <Route
            path="/pathfinder"
            element={<Pathfinder />}
          />

          <Route
            path="/audience-segments"
            element={<AudienceSegments />}
          />

          {/* ================= SALES HUB ================= */}

          <Route
            path="/prospecting-agent"
            element={<ProspectingAgent />}
          />

          <Route
            path="/lead-management"
            element={<LeadManagement />}
          />

          <Route
            path="/free-meeting-scheduler"
            element={<FreeMeetingScheduler />}
          />

          <Route
            path="/free-email-tracking"
            element={<FreeEmailTracking />}
          />

          <Route
            path="/sales-automation"
            element={<SalesAutomation />}
          />

          <Route
            path="/buying-intent"
            element={<BuyingIntent />}
          />

          <Route
            path="/buying-groups"
            element={<BuyingGroups />}
          />

          <Route
            path="/call-tracking"
            element={<CallTracking />}
          />

          <Route
            path="/calling-app-integrations"
            element={<CallIntegrations />}
          />

          <Route
            path="/call-preparations"
            element={<CallPreparations />}
          />

          <Route
            path="/sales-prospecting"
            element={<SalesProspecting />}
          />

          <Route
            path="/meeting-prep"
            element={<MeetingPrep />}
          />

          <Route
            path="/team-booking-links"
            element={<TeamBookingLinks />}
          />

          <Route
            path="/calendar-connection"
            element={<CalendarConnection />}
          />

          <Route
            path="/sales-extensions"
            element={<SalesExtensions />}
          />

          {/* ================= DEAL MANAGEMENT ================= */}

          <Route
            path="/deal-scoring"
            element={<DealScoring />}
          />

          <Route
            path="/deal-pipeline"
            element={<DealPipeline />}
          />

          <Route
            path="/ai-guided-selling"
            element={<AIGuidedSelling />}
          />

          <Route
            path="/sales-trend-report"
            element={<SalesTrendReport />}
          />

          <Route
            path="/sales-hub-academy"
            element={<SalesHubAcademy />}
          />

          <Route
            path="/sales-prospecting-course"
            element={<ProspectingCourse />}
          />

          <Route
            path="/notetaker"
            element={<Notetaker />}
          />

          <Route
            path="/deal-progression"
            element={<DealProgression />}
          />

          <Route
            path="/deal-plans"
            element={<DealPlans />}
          />

          <Route
            path="/close-plan-workflow"
            element={<ClosePlanWorkflow />}
          />

          {/* ================= REVENUE AND CPQ ================= */}

          <Route
            path="/cpq-revenue-hub"
            element={<CpqRevenueHub />}
          />

          <Route
            path="/cpq-setup-guide"
            element={<CpqSetupGuide />}
          />

          <Route
            path="/pricing-product"
            element={<PricingProduct />}
          />

          <Route
            path="/pricing"
            element={<HubPricing />}
          />

          <Route
            path="/quote-tracking"
            element={<QuoteTracking />}
          />

          <Route
            path="/product-library"
            element={<ProductLibrary />}
          />

          <Route
            path="/create-share-quotes"
            element={<CreateShareQuotes />}
          />

          <Route
            path="/quote-approvals"
            element={<QuoteApprovals />}
          />

          <Route
            path="/invoices"
            element={<Invoices />}
          />

          <Route
            path="/payment-links"
            element={<PaymentLinks />}
          />

          <Route
            path="/setup-payment-links"
            element={<SetupPaymentLinks />}
          />

          <Route
            path="/smoother-payment-experience"
            element={<SmootherPaymentExperience />}
          />

          <Route
            path="/payment-guide"
            element={<PaymentGuide />}
          />

          <Route
            path="/invoicing-process"
            element={<InvoicingProcess />}
          />

          <Route
            path="/setup-invoices"
            element={<SetupInvoices />}
          />

          {/* ================= SALES CONTENT ================= */}

          <Route
            path="/playbooks"
            element={<Playbooks />}
          />

          <Route
            path="/document-library"
            element={<DocumentLibrary />}
          />

          <Route
            path="/sales-document-article"
            element={<SalesDocumentArticle />}
          />

          <Route
            path="/sales-content-tools"
            element={<SalesHubContentTools />}
          />

          {/* ================= AI AGENTS ================= */}

          <Route
            path="/personal-outreach"
            element={<PersonalOutreach />}
          />

          <Route
            path="/data-agent"
            element={<DataAgent />}
          />

          <Route
            path="/enrich-contact"
            element={<EnrichContact />}
          />

          <Route
            path="/capture-qualify-leads"
            element={<CaptureQualifyLeads />}
          />

          <Route
            path="/customer-agent"
            element={<CustomerAgent />}
          />

          <Route
            path="/alchemize-assistant"
            element={<BreezeAssistant />}
          />
          <Route path="/breezeassistant" element={<BreezeAssistant />} />

          {/* ================= SALES REPORTING ================= */}

          <Route
            path="/sales-methodology-scoring"
            element={<SalesMethodologyScoring />}
          />

          <Route
            path="/sales-analytics-report"
            element={<SalesAnalyticsReport />}
          />

          <Route
            path="/reporting-certification"
            element={<ReportingCertification />}
          />

          <Route
            path="/create-sales-reports"
            element={<CreateSalesReports />}
          />

          <Route
            path="/sales-reporting-resources"
            element={<SalesReportingResources />}
          />

          {/* ================= CONVERSATION INTELLIGENCE ================= */}

          <Route
            path="/conversation-intelligence"
            element={<ConversationIntelligence />}
          />

          {/* ================= APP MARKETPLACE ================= */}

          <Route
            path="/app-marketplace"
            element={<AppMarketplace />}
          />

          {/* ================= ACADEMY COURSE ================= */}

          <Route
            path="/academy-course"
            element={<AcademyCourse />}
          />

          {/* ================= CUSTOMER SERVICE METRICS ================= */}

          <Route
            path="/customer-service-metrics"
            element={<CustomerServiceMetrics />}
          />

          {/* ================= FORECASTING SOFTWARE ================= */}

          <Route
            path="/forecasting-software"
            element={<ForecastingSoftware />}
          />

          <Route
            path="/ultimate-guide-sales-forecasting"
            element={<UltimateGuideSalesForecasting />}
          />

          <Route
            path="/sales-reporting-dashboard"
            element={<SalesReportingDashboard />}
          />

          <Route path="/sales-pipeline-visibility" element={<SalesPipelineVisibility />} />

          <Route path="/sales-forecasting-crm" element={<SalesForecastingCrm />} />

          {/* ================= CUSTOMER BLOG ARTICLES ================= */}
          <Route path="/auto-response-emails" element={<AutoResponseEmails />} />
          <Route path="/manual-lead-scoring" element={<ManualLeadScoring />} />
          <Route path="/user-permissions" element={<UserPermissions />} />
          <Route path="/best-sales-forecasting" element={<BestSalesForecasting />} />
          <Route path="/emailmarketingguide" element={<EmailMarketingGuide />} />
          <Route path="/emailtemplateguide" element={<EmailTemplateGuide />} />
          <Route path="/salesemailtemplate" element={<SalesEmailTemplate />} />
                <Route path="/crm" element={<Crm />} />
        <Route path="/crmdatabase" element={<CrmDatabase />} />
        <Route path="/crmintegration" element={<CrmIntegration />} />
                  </Route>
      </Routes>

      </Suspense>

    </BrowserRouter>
  );
}

export default App;
