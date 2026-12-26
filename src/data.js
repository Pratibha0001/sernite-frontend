const s=(slug,title,problem,features,tech)=>({slug,title,problem,features:features.split(','),tech})
export const services=[
s('web','Web Development','An outdated or slow website loses enquiries.','Business websites,Web applications,Custom portals,Responsive layouts','React, Node.js, MongoDB'),
s('software','Software Development','Manual work and scattered spreadsheets slow teams down.','Business software,Enterprise systems,Workflow automation,Client portals','Node.js, Express, MongoDB'),
s('mobile','Mobile App Development','Customers expect to reach you from their phones.','Planning and design,Native apps,Cross-platform apps,Maintenance','React Native, Kotlin, Swift'),
s('android','Android App Development','Android users need an app that works across many devices.','Device compatibility,Push notifications,API integrations,Play Store release','Kotlin, Android Studio, Firebase'),
s('ios','iOS App Development','Apple users expect a polished, consistent app.','Native interface,Apple Pay integration,iPhone and iPad layouts,App Store release','Swift, SwiftUI, Xcode'),
s('cloud','Cloud Computing','Fixed servers are costly and hard to scale.','Cloud hosting,Migration,Auto scaling,Monitoring and support','AWS, Azure, Docker'),
s('ai-ml','AI & Machine Learning','Useful data sits unused while teams repeat routine tasks.','Intelligent automation,Chatbots,Data-driven applications,Forecasting','Python, scikit-learn, TensorFlow'),
s('ui-ux','UI/UX Design','Confusing screens make people give up.','User research,User flows and wireframes,Prototypes,Usability testing','Figma, FigJam'),
s('ecommerce','E-commerce Development','Selling only offline limits your reach.','Storefront and catalogue,Cart and checkout,Payment integration,Order management','React, Node.js, Razorpay'),
s('crm-erp','Custom CRM & ERP','Sales, stock and operations live in separate tools.','Customer and sales modules,Inventory,Reporting,Workflow approvals','React, Express, MongoDB')]
export const posts=[
{slug:'mern-basics',title:'Why teams pick the MERN stack',cat:'Web',text:'One language across the browser and server makes handovers simpler. MongoDB, Express, React and Node.js cover the whole application.'},
{slug:'cloud-move',title:'Planning a cloud migration',cat:'Cloud',text:'List what you run today, move low-risk systems first, and keep a rollback plan for each step.'},
{slug:'good-forms',title:'Designing forms people finish',cat:'Design',text:'Ask only for what you need, label every field and explain errors next to the field.'}]
export const projects=[
{slug:'retail-store',title:'Retail online store',cat:'E-commerce',text:'Sample project: catalogue, cart and order tracking.',tech:'React, Node.js'},
{slug:'clinic-app',title:'Clinic booking app',cat:'Mobile',text:'Sample project: appointments and reminders.',tech:'React Native'},
{slug:'sales-crm',title:'Sales CRM',cat:'CRM',text:'Sample project: leads, follow-ups and reports.',tech:'MERN'}]
const x=(a,b,c)=>[a,b,c]
export const extra={
web:x('responsive website, admin panel and source code','more enquiries from a faster, clearer site.','Requirements,Sitemap and design,Build,Browser testing,Launch'),
software:x('custom application, user manual and training','less manual work and fewer errors.','Discovery,Process mapping,Development,Testing,Deployment and support'),
mobile:x('app builds, API integration and store listing','customers can reach you anywhere.','Idea,Prototype,Development,Device testing,Release'),
android:x('signed app bundle, source code and Play Store setup','reach across a wide range of devices.','Requirements,Material design,Kotlin build,Device testing,Play release'),
ios:x('App Store build, source code and listing assets','a consistent experience on Apple devices.','Requirements,Interface design,Swift build,TestFlight,App Store release'),
cloud:x('architecture plan, migrated workloads and monitoring','capacity that grows with demand.','Audit,Architecture,Migration,Validation,Monitoring'),
'ai-ml':x('trained model or chatbot, API and evaluation report','faster decisions and less repetitive work.','Use case,Data preparation,Model building,Evaluation,Integration'),
'ui-ux':x('user flows, wireframes, prototype and style guide','products people understand quickly.','Research,User flows,Wireframes,Prototype,Usability testing'),
ecommerce:x('online store, payment setup and order dashboard','sell at any hour.','Catalogue planning,Store design,Cart and checkout,Payment testing,Launch'),
'crm-erp':x('configured modules, reports and staff training','one reliable view of the business.','Requirement analysis,Module design,Development,Data import,Deployment')}
