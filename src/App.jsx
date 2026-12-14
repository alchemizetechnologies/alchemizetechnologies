import Crm from "./Component/crm.jsx";
import CrmDatabase from "./Component/crmdatabase.jsx";
import CrmIntegration from "./Component/crmintegration.jsx";
import EmailMarketingGuide from "./Component/emailmarketingguide.jsx";
import EmailTemplateGuide from "./Component/emailtemplateguide.jsx";
import SalesEmailTemplate from "./Component/salesemailtemplate.jsx";
import BestSalesForecasting from "./Component/bestsalesforecasting.jsx";
import AutoResponseEmails from "./Component/autoresponseemails.jsx";
import ManualLeadScoring from "./Component/manaulleadscoring.jsx";
import UserPermissions from "./Component/userpermissions.jsx";
import SalesForecastingCrm from "./Component/salesforecastingcrm.jsx";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ================= MAIN COMPONENTS ================= */

import MarketingHub from "./Component/MarketingHub";
import SalesHub from "./Component/SalesHub";
import ServiceHub from "./Component/ServiceHub";
import KnowledgeBaseBeta from "./Component/knowledgebasebeta.jsx";
import CustomerPortal from "./Component/customerportal.jsx";
import SetupCustomerPortal from "./Component/setupcustomerportal.jsx";
import AccessCustomerPortal from "./Component/accesscustomerportal.jsx";
import KnowledgeBaseSoftware from "./Component/knowledgebasesoftware.jsx";
import KnowledgeBaseArticles from "./Component/knowledgebasearticles.jsx";
import KnowledgeBaseTutorials from "./Component/knowledgebasetutorials.jsx";
import CreateManageKnowledgeBase from "./Component/create&manageknowledgebase.jsx";
import FullyIntegratedSmartCrm from "./Component/fullyintegratedsmartcrm.jsx";
import DealProgression from "./Component/dealprogression.jsx";
import AIContentWriter from "./Component/aicontentwriter.jsx";
import ChatbotBuilder from "./Component/chatbotbuilder.jsx";
import EmailTemplates from "./Component/emailtemplates.jsx";
import LiveChat from "./Component/livechat.jsx";
import ChatbotMarketers from "./Component/chatbotmarketers.jsx";
import CreateBot from "./Component/createbot.jsx";
import BlogIdeaGenerator from "./Component/blogideagenerator.jsx";
import ContentMarketingCourse from "./Component/contentmarketingcourse.jsx";
import FreeContentResources from "./Component/freecontentresources.jsx";
import MobileApp from "./Component/mobileapp.jsx";
import ConversationCalling from "./Component/conversationcalling.jsx";
import TaskActivities from "./Component/task&activities.jsx";
import IncreaseProductivity from "./Component/increaseproductivity.jsx";
import TaskManagementGuide from "./Component/taskmanagementguide.jsx";
import TaskManagementTools from "./Component/taskmanagementtools.jsx";
import Deals from "./Component/deals.jsx";
import DataSync from "./Component/datasync.jsx";
import WhatDataSync from "./Component/whatdatasync.jsx";
import DataTraining from "./Component/datatraining.jsx";
import UserManagement from "./Component/usermanagement.jsx";
import GuideSalesPipeline from "./Component/guidesalespipeline.jsx";
import PipelineFull from "./Component/pipelinefull.jsx";
import CrmImport from "./Component/crmimport.jsx";
import ThirdPartyIntegration from "./Component/thirdpartyintegration.jsx";
import TechnicalConsultant from "./Component/technicalconsultant.jsx";
import ApiEndpoints from "./Component/apiendpoints.jsx";
import ContactManagement from "./Component/contactmanagement.jsx";
import CreateContacts from "./Component/createcontacts.jsx";
import ContactDatabase from "./Component/contactdatabase.jsx";
import GuideContactManagement from "./Component/guidecontactmanagement.jsx";
import CustomerSuccessWorkspace from "./Component/customersuccessworkspace.jsx";
import FeedbackManagement from "./Component/feedbackmanagement.jsx";
import FeedbackStrategy from "./Component/feedbackstrategy.jsx";
import CustomerFeedback from "./Component/customerfeedback.jsx";
import CustomerSatisfactionSurvey from "./Component/customersatisfactionsurvey.jsx";
import CustomerSuccess from "./Component/customersuccess.jsx";
import CustomerSuccessMetrics from "./Component/customersuccessmetrics.jsx";
import ScailingCustomerSuccess from "./Component/scailingcustomersuccess.jsx";
import ServiceAnalytics from "./Component/serviceanalytics.jsx";
import AutomatedCustomerService from "./Component/automatedcustomerservice.jsx";
import WorkflowAutomation from "./Component/workflowautomation.jsx";
import CustomerExperienceAnalytics from "./Component/customerexperienceanalytics.jsx";
import ServiceReports from "./Component/servicereports.jsx";
import MetricsSaas from "./Component/metricssaas.jsx";
import SlaManagement from "./Component/slamanagement.jsx";
import DeskWorkspace from "./Component/deskworkspace.jsx";
import HelpDesk from "./Component/helpdesk.jsx";
import KeysHelpDesk from "./Component/keyshelpdesk.jsx";
import OmnichannelCom from "./Component/omnichannelcom.jsx";
import Omnichannel from "./Component/omnichannel.jsx";
import DiscoverMessaging from "./Component/discovermessaging.jsx";
import ConnectChannels from "./Component/connectchannels.jsx";
import HelpDeskTool from "./Component/helpdesktool.jsx";
import ContentHub from "./Component/ContentHub";
import ScalableCMS from "./Component/scalablecms.jsx";
import VideoMarketing from "./Component/videomarketing.jsx";
import VideoTipsData from "./Component/videotipsdata.jsx";
import OptimizeVideos from "./Component/optimizevideos.jsx";
import LeadGenerationResources from "./Component/leadgenerationresources.jsx";
import CMSTraining from "./Component/cmstraining.jsx";
import DeveloperQuickStartGuide from "./Component/developerquickstartguide.jsx";
import LandingPages from "./Component/landingpages.jsx";
import AIBlogWriter from "./Component/aiblogwriter.jsx";
import WriteBlogGuide from "./Component/writeblogguide.jsx";
import IncreaseOrganicTraffic from "./Component/increaseorganictraffic.jsx";
import UltimateGuideLP from "./Component/ultimateguidelp.jsx";
import BestELPEx from "./Component/bestelpex.jsx";

import ContentAgent from "./Component/contentagent.jsx";
import Ads from "./Component/ads";
import FormShortening from "./Component/formshortening";
import SocialMediaManagement from "./Component/socialmediamanagement";

import DataHub from "./Component/DataHub";
import Automation from "./Component/automation.jsx";
import ProgrammableAutomation from "./Component/programmableautomation.jsx";
import SetupProgrammableAutomation from "./Component/setupprogrammableautomation.jsx";
import DataStudio from "./Component/datastudio.jsx";
import CloudStorageData from "./Component/cloudstoragedata.jsx";
import DataSharing from "./Component/datasharing.jsx";
import WhyIntegrate from "./Component/whyintegrate.jsx";
import DataQualityOverview from "./Component/dataqualityoverview.jsx";
import DataClean from "./Component/dataclean.jsx";
import FormattingData from "./Component/formattingdata.jsx";
import RevenueHub from "./Component/RevenueHub";
import SmartCrm from "./Component/SmartCrm";
import AgentHub from "./Component/AgentHub";
const AgentBuilder = lazy(() => import("./Component/agentbuider.jsx"));
const CampaignAgent = lazy(() => import("./Component/campaignagent.jsx"));
import SmallBuisness from "./Component/Small Buisness";
import AlchemizeCustomerPlatform from "./Component/AlchemizeCustomerPlatform";
import AEO from "./Component/AEO";
const AeoGuide = lazy(() => import("./Component/aeoguide.jsx"));
const AiSearchGrader = lazy(() => import("./Component/aisearchgrader.jsx"));
const StateOfAeo = lazy(() => import("./Component/stateofaeo.jsx"));
const RankOnAnswerEngines = lazy(() => import("./Component/rankonanswerengines.jsx"));
const ContextEngineering = lazy(() => import("./Component/contextengineering.jsx"));

/* ================= SALES REPORTING ================= */

import SalesMethodologyScoring from "./Component/sales methodology scoring.jsx";
import SalesAnalyticsReport from "./Component/sales analytics report.jsx";
import ReportingCertification from "./Component/reporting certification.jsx";
import CreateSalesReports from "./Component/CreateSalesReports.jsx";
import SalesReportingResources from "./Component/sales reporting resources.jsx";

/* ================= CONVERSATION INTELLIGENCE ================= */

import ConversationIntelligence from "./Component/ConversationIntelligence.jsx";
import AppMarketplace from "./Component/appmarketplace.jsx";
import AcademyCourse from "./Component/academycourse.jsx";
import CustomerServiceMetrics from "./Component/customerservicemetrics.jsx";

/* ================= FORECASTING SOFTWARE ================= */

import ForecastingSoftware from "./Component/forecastingsoftware.jsx";
import UltimateGuideSalesForecasting from "./Component/ultimateguidesalesforecasting.jsx";
import SalesReportingDashboard from "./Component/salesreportingdashboard.jsx";
import SalesPipelineVisibility from "./Component/salespipelinevisibility.jsx";
/* ================= LAZY LOADED COMPONENTS ================= */

const AudienceSegments = lazy(() =>
  import("./Component/audiencesegment")
);

const ProspectingAgent = lazy(() =>
  import("./Component/prospectingagent.jsx")
);

const LeadManagement = lazy(() =>
  import("./Component/leadmanagement")
);

const FreeMeetingScheduler = lazy(() =>
  import("./Component/freemeetingscheduler")
);

const FreeEmailTracking = lazy(() =>
  import("./Component/freeemailtracking")
);

const SalesAutomation = lazy(() =>
  import("./Component/salesautomation")
);

const BuyingIntent = lazy(() =>
  import("./Component/buyingintent")
);

const BuyingGroups = lazy(() =>
  import("./Component/buyinggroups")
);

const CallTracking = lazy(() =>
  import("./Component/calltracking")
);

const CallIntegrations = lazy(() =>
  import("./Component/callintegrations")
);

const CallPreparations = lazy(() =>
  import("./Component/callpreparations")
);

const SalesProspecting = lazy(() =>
  import("./Component/salesprospecting")
);

const MeetingPrep = lazy(() =>
  import("./Component/meetingprep")
);

const TeamBookingLinks = lazy(() =>
  import("./Component/bokkinglinks")
);

const CalendarConnection = lazy(() =>
  import("./Component/calendarconection")
);

const SalesExtensions = lazy(() =>
  import("./Component/salesextensions")
);

const DealScoring = lazy(() =>
  import("./Component/dealscoring")
);

const DealPipeline = lazy(() =>
  import("./Component/dealpipeline")
);

const AIGuidedSelling = lazy(() =>
  import("./Component/aiguidedselling")
);

const SalesTrendReport = lazy(() =>
  import("./Component/salestrendreport")
);

const SalesHubAcademy = lazy(() =>
  import("./Component/saleshubacademy")
);

const ProspectingCourse = lazy(() =>
  import("./Component/prospectingcourse")
);

const Notetaker = lazy(() =>
  import("./Component/notetaker")
);

const Playbooks = lazy(() =>
  import("./Component/playbooks")
);

const DocumentLibrary = lazy(() =>
  import("./Component/documentlibrary")
);

const SalesDocumentArticle = lazy(() =>
  import("./Component/salesdocumentarticle")
);

const SalesHubContentTools = lazy(() =>
  import("./Component/saleshubcontenttools")
);

const DealPlans = lazy(() =>
  import("./Component/dealplans")
);

const ClosePlanWorkflow = lazy(() =>
  import("./Component/closeplanworkflow")
);

const CpqRevenueHub = lazy(() =>
  import("./Component/cpqrevenuehub")
);

const CpqSetupGuide = lazy(() =>
  import("./Component/cpqsetupguide")
);

const PricingProduct = lazy(() =>
  import("./Component/pricingproduct")
);

const QuoteTracking = lazy(() =>
  import("./Component/quotetracking")
);

const Invoices = lazy(() =>
  import("./Component/invoices.jsx")
);

const ProductLibrary = lazy(() =>
  import("./Component/productlibrary")
);

const CreateShareQuotes = lazy(() =>
  import("./Component/cretae and share quote")
);

const QuoteApprovals = lazy(() =>
  import("./Component/approvals")
);

const Payments = lazy(() => import("./Component/payments.jsx"));
const RevenueReporting = lazy(() => import("./Component/revenuereporting.jsx"));
const ExternalRevenue = lazy(() => import("./Component/externalrevenue.jsx"));
const RevenueAgent = lazy(() => import("./Component/revenueagent.jsx"));
const McpConnectors = lazy(() => import("./Component/mcpconnectors.jsx"));
import PaymentsHallOfFame from "./Component/paymentshalloffame.jsx";
import PaymentProcessingPricing from "./Component/paymentprocessingpricing.jsx";
import SetupPayments from "./Component/setuppayments.jsx";

const PaymentLinks = lazy(() =>
  import("./Component/paymentlinks")
);

const CpqSoftware = lazy(() => import("./Component/cpqsoftware.jsx"));
const Contracts = lazy(() => import("./Component/contracts.jsx"));
const SubscriptionBilling = lazy(() => import("./Component/subscriptionbilling.jsx"));
const BillingModel = lazy(() => import("./Component/billingmodel.jsx"));
const BillingSoftware = lazy(() => import("./Component/billingsoftware.jsx"));

const QuoteSoftware = lazy(() =>
  import("./Component/quotesoftware.jsx")
);

const SetupPaymentLinks = lazy(() =>
  import("./Component/setup payment links")
);

const SmootherPaymentExperience = lazy(() =>
  import("./Component/smoother payment experience")
);

const PaymentGuide = lazy(() =>
  import("./Component/paymentguide")
);

const InvoicingProcess = lazy(() =>
  import("./Component/invoicingprocess")
);

const SetupInvoices = lazy(() =>
  import("./Component/setupinvoices")
);

const PersonalOutreach = lazy(() =>
  import("./Component/personaloutreach")
);

const DataAgent = lazy(() =>
  import("./Component/DataAgent.jsx")
);

const EnrichContact = lazy(() =>
  import("./Component/enrichcontact")
);

const CaptureQualifyLeads = lazy(() =>
  import("./Component/capturequalityleads")
);

const CustomerAgent = lazy(() =>
  import("./Component/customeragent.jsx")
);

const BreezeAssistant = lazy(() =>
  import("./Component/breezeassistant.jsx")
);

const NurtureAgent = lazy(() =>
  import("./Component/nurtureagent.jsx")
);

const AIPoweredEmails = lazy(() =>
  import("./Component/aipoweredemails")
);

const MobileMessaging = lazy(() =>
  import("./Component/mobilemessaging")
);

const MobileMarketingGuide = lazy(() =>
  import("./Component/mobilemarketingguide")
);

const LookalikeLists = lazy(() =>
  import("./Component/lookalike")
);

const CustomerSegmentation = lazy(() =>
  import("./Component/customersegmentation")
);

const CreateAndUseList = lazy(() =>
  import("./Component/createanduselist")
);

const TipsFindingAudience = lazy(() =>
  import("./Component/tipsfindingaudience")
);

const Personalization = lazy(() =>
  import("./Component/personalization")
);

const GuidePersonalizationApp = lazy(() =>
  import("./Component/guidepersonalizationapp")
);

const ContentVariants = lazy(() =>
  import("./Component/contentvariants")
);

const LoopMarketing = lazy(() =>
  import("./Component/loopmarketing")
);

const MarketingStudio = lazy(() =>
  import("./Component/marketingstudio")
);

const MarketingAnalytics = lazy(() =>
  import("./Component/marketinganalytics")
);

const WebAnalytics = lazy(() =>
  import("./Component/webanalytics")
);

const CampaignReports = lazy(() =>
  import("./Component/campaighnreports")
);

const DashboardReporting = lazy(() =>
  import("./Component/dashboardreporting.jsx")
);

const MarketingReports = lazy(() =>
  import("./Component/marketingreports")
);

const AdvancedMarketingReport = lazy(() =>
  import("./Component/advancedmarketingreport")
);

const Pathfinder = lazy(() =>
  import("./Component/pathfinder")
);

/* ================= MAIN APP ================= */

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

          {/* ================= MAIN HUBS ================= */}

          <Route path="/" element={<MarketingHub />} />

          <Route path="/marketing" element={<MarketingHub />} />

          <Route path="/sales" element={<SalesHub />} />

          <Route path="/service" element={<ServiceHub />} />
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
      </Routes>

      </Suspense>

    </BrowserRouter>
  );
}

export default App;
