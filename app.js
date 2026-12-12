/*
 * FILE GUIDE: app.js contains the demo data, text labels, page templates, and interactions.
 * Scroll through the section comments to find each feature.
 *
 * TechSeba interactive frontend prototype.
 * Browser/localStorage demo only. Production authentication, payment verification,
 * phone OTP and cross-user database access must be implemented in the Java backend.
 */
// DOM HELPERS: short utilities used throughout the interface.
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = (v) => `৳${Number(v || 0).toLocaleString('en-BD')}`;
const now = () => Date.now();
const ROLES = ['CUSTOMER','TECH','ADMIN'];
const CATEGORIES = ['HARDWARE','SOFTWARE','NETWORK','OS','OTHER'];
const DEVICES = ['LAPTOP','DESKTOP','PRINTER','ROUTER','OTHER'];
const CLOSED = ['RESOLVED','CLOSED','CANCELLED'];
const OTP_DEMO = '246810';
const MERCHANT_PLACEHOLDER = 'Add TechSeba official merchant number before launch';

// TEXT LABELS: user-facing copy for navigation, forms, tickets, and dashboards.
const T = {en:{
  home:'Home',services:'Services',pricing:'Service prices',how:'How it works',track:'Track ticket',faq:'FAQs',login:'Log in',register:'Create account',logout:'Log out',dashboard:'Dashboard',support:'Get support',
  heroTitle:'IT support, repair and pickup — all in one place.',heroText:'Tell us what is wrong, choose a service or request a call, and follow every update from your TechSeba account.',heroCta:'Request a service',heroSecondary:'View service prices',loginHeadline:'Tech problems? Get expert help without the hassle.',loginText:'Sign in to manage requests, follow technician updates and keep your service history together.',
  customer:'Customer',technician:'Technician',admin:'Admin',welcome:'Welcome',newTicket:'Create a service request',myTickets:'My service requests',allTickets:'All requests',ticketNo:'Ticket ID',issue:'Problem title',category:'Category',device:'Device',description:'Describe the problem',mobile:'Mobile number',address:'Address',area:'Area / city',service:'Select a service',priority:'Priority',status:'Status',price:'Service price',priceNote:'Indicative service charge. Parts, special licences and complex repairs are quoted separately.',
  hardware:'Hardware',software:'Software',network:'Network',os:'Operating system',other:'Not sure / Other',laptop:'Laptop',desktop:'Desktop PC',printer:'Printer',router:'Router',otherDevice:'Other device',
  payNow:'I know the service — pay now',callFirst:'I need help identifying the problem — call me first',payNowDesc:'Submit the selected service and payment reference. After payment verification, an admin will choose and assign a suitable technician. No confirmation call is required.',callFirstDesc:'Submit without payment. TechSeba will call to understand the issue, confirm the service and share the final price. Pay after approving the quote.',
  payMethod:'Payment method',bkash:'bKash',nagad:'Nagad',trx:'Transaction ID',merchant:'Merchant payment number',paymentWarning:'Never enter your bKash/Nagad PIN or OTP here. This prototype only records a transaction reference; an admin must verify payment.',
  handover:'Device handover (Hardware / OS services)',pickup:'TechSeba picks up from my address',sendToCenter:'I will send / drop off the device at TechSeba',returnMethod:'How should we return your device?',deliverBack:'Deliver the repaired device to my address',collect:'I will collect it from TechSeba',pickupNote:'Pickup and return availability depends on your area. The team will confirm any transport fee before collection.',
  submit:'Submit service request',cancel:'Cancel',choosePath:'Choose how you want to proceed',callbackNote:'After submission, our team will call you to clarify the issue and confirm the service. A technician will be assigned within 1 hour after service confirmation and payment verification.',paidNote:'After your transaction is verified, an admin will assign a suitable technician. Target assignment time: within 1 hour of verification.',
  submitted:'Your request has been submitted.',requestCall:'Callback requested',quoteSent:'Service quote ready',paymentReview:'Payment under review',assigned:'Technician assigned',inProgress:'In progress',waiting:'Waiting for your information',resolved:'Resolved',closed:'Closed',cancelled:'Cancelled',new:'New',pending:'Pending',
  loginAs:'Continue as',password:'Password',show:'Show',hide:'Hide',forgot:'Forgot password?',forgotTitle:'Reset your password',sendCode:'Send verification code',verifyReset:'Verify code and reset password',newPassword:'New password',code:'Verification code',demoOtp:'Local demo verification code',resetSuccess:'Password updated. Please log in with your new password.',resetFail:'Could not verify these details. Check the selected role, number and code.',
  noAccount:'New to TechSeba?',already:'Already have an account?',registerCustomer:'Create customer account',samePhoneInfo:'The same mobile number can be used for different roles, but each role has its own password and account.',duplicateRole:'An account with this number already exists for this role.',invalidPhone:'Enter a valid Bangladeshi mobile number, e.g. 01712345678.',invalidLogin:'Incorrect mobile number, password or role.',passwordLength:'Password must contain at least 8 characters.',required:'Please complete this field.',
  adminCalls:'Call requests',adminPayments:'Payment review',adminAll:'All tickets',adminTechs:'Technicians',adminReports:'Reports',adminPrices:'Price list',callNeeded:'Call customer',recordCall:'Record call & send quote',callOutcome:'Call outcome',confirmed:'Customer wants the service',noAnswer:'No answer — try again',notInterested:'Customer declined',quoteAmount:'Confirmed service price (BDT)',sendQuote:'Send quote to customer',awaitingQuote:'Waiting for customer approval and payment',approvePay:'Approve quote & continue to payment',payQuote:'Submit payment reference',verify:'Verify payment',reject:'Reject payment',assignedTo:'Assigned technician',unassigned:'Not yet assigned',noTechnicians:'No active technician is available. Admin must assign one.',
  oneHour:'Technician assignment target: within 1 hour after service confirmation and payment verification.',
  total:'Total requests',awaitingCall:'Awaiting call',awaitingPayment:'Awaiting payment verification',active:'Active jobs',done:'Completed',none:'No records to show yet.',details:'View details',updateStatus:'Update status',resolution:'Resolution note',save:'Save',message:'Message',sendMessage:'Send message',history:'Request timeline',callbackIntro:'Please keep your phone available. Our support team will contact you to understand the problem and confirm the service and final price.',
  pricesTitle:'Transparent starter prices',pricesIntro:'Common service charges for planning. Final quotes are confirmed before work begins; replacement parts and licensed software are separate.',from:'From',quote:'Quote after diagnosis',partsExtra:'Parts extra',choose:'Choose this service',viewAll:'View all services',
  windows:'Windows installation + drivers + updates',linux:'Linux installation + setup',virus:'Virus / malware cleanup',drivers:'Driver installation',softwarePack:'Software installation package',backup:'Data backup / transfer',diagnosis:'Hardware diagnosis',laptopClean:'Laptop cleaning / basic servicing',thermal:'Fan cleaning + thermal paste',ramSsd:'RAM / SSD installation labour',motherboard:'Motherboard repair',screen:'Screen / battery replacement',wifi:'Wi-Fi troubleshooting',routerSetup:'Router setup & security configuration',onsite:'On-site visit / pickup charge',
  quoteOnly:'Final price after diagnosis',licenseNote:'Windows licence is not included. Customer must provide a valid licence where required.',partsNote:'Parts and replacement components are billed separately after customer approval.',
  call:'Request a call',statusMessage:'We aim to assign a technician within 1 hour after your service is confirmed and payment is verified.',
  adminOnly:'Technician and admin accounts are created by TechSeba administration.',demoAccess:'Local demo access (not for public production)',demoNote:'Demo-only accounts are stored in this browser. Do not publish this version as a live service.',resetDemo:'Reset local demo data',
  homeVisit:'Home visit',serviceZone:'Service area',pickupFee:'Pickup / return from ৳300 in supported zones; outside-area fees are confirmed by the team.',
  saved:'Saved successfully.',badData:'Please check the highlighted fields.',
  callbackPending:'Callback requested — no payment taken yet.',paymentPending:'Payment reference submitted. Waiting for admin verification.',
  serviceRequired:'Choose a fixed-price service to use Pay now. For diagnosis-based work, choose Call me first.',
  authDemo:'Security note: this browser-only prototype is for demonstration. Live accounts require server-side password hashing and SMS OTP verification.'
}};
const t = k => T.en[k] || k;

// SERVICE CATALOGUE: service names, categories, and customer-facing starting prices.
const SERVICES = [
  {id:'windows',cat:'OS',name:'windows',price:1500,kind:'fixed',note:'OS installation, device drivers and standard updates. Licence not included.'},
  {id:'linux',cat:'OS',name:'linux',price:1000,kind:'fixed',note:'Linux installation and basic setup.'},
  {id:'virus',cat:'SOFTWARE',name:'virus',price:800,kind:'fixed',note:'Basic malware cleanup; severe infections may need a quote.'},
  {id:'drivers',cat:'SOFTWARE',name:'drivers',price:300,kind:'fixed'},
  {id:'softwarePack',cat:'SOFTWARE',name:'softwarePack',price:500,kind:'fixed'},
  {id:'backup',cat:'SOFTWARE',name:'backup',price:500,kind:'from',note:'Depends on data volume and drive condition.'},
  {id:'diagnosis',cat:'HARDWARE',name:'diagnosis',price:500,kind:'fixed',note:'Initial fee; may be changed after completing repair.'},
  {id:'laptopClean',cat:'HARDWARE',name:'laptopClean',price:1000,kind:'fixed'},
  {id:'thermal',cat:'HARDWARE',name:'thermal',price:1500,kind:'fixed'},
  {id:'ramSsd',cat:'HARDWARE',name:'ramSsd',price:500,kind:'from',note:'Labour only. RAM / SSD hardware is extra.'},
  {id:'motherboard',cat:'HARDWARE',name:'motherboard',price:null,kind:'quote'},
  {id:'screen',cat:'HARDWARE',name:'screen',price:null,kind:'quote'},
  {id:'wifi',cat:'NETWORK',name:'wifi',price:500,kind:'fixed'},
  {id:'routerSetup',cat:'NETWORK',name:'routerSetup',price:800,kind:'fixed'},
  {id:'onsite',cat:'OTHER',name:'onsite',price:500,kind:'from'}
];
const SERVICE_PRICE = id => SERVICES.find(s=>s.id===id);
// LOCAL DEMO ACCOUNTS: test-only technician/admin logins; no sample customer is created.
const DEMO = {
  ADMIN:{phone:'01733333333',password:'demo123',name:'TechSeba Admin'},
  TECH:{phone:'01722222222',password:'demo123',name:'Rahim Support',skills:['HARDWARE','OS']},
  TECH2:{phone:'01744444444',password:'demo123',name:'Nusrat Support',skills:['NETWORK','SOFTWARE']}
};
// APPLICATION STATE: loaded demo database, signed-in user, active page, and form state.
let db, me=null, view='home', roleChoice='CUSTOMER', adminTab='calls', forgotState=null, pendingCategory='';
let currentId=null, errors={}, pendingService='';
let customerTicketFilter='ALL', customerTicketSearch='';
const n = x => Number(x||0).toLocaleString('en-BD');
const dateTime = x => new Date(x).toLocaleString('en-GB',{timeZone:'Asia/Dhaka',dateStyle:'medium',timeStyle:'short'});
const normPhone = p => String(p||'').replace(/\D/g,'').replace(/^880/,'0');
const validPhone = p => /^01[3-9]\d{8}$/.test(normPhone(p));
const makeId = () => `${Date.now()}-${Math.floor(Math.random()*9999)}`;
const tickets = () => db.tickets;
const userById = id => db.users.find(u=>String(u.id)===String(id));
const ticketById = id => tickets().find(x=>String(x.id)===String(id));
const userName = id => userById(id)?.name || 'System';
const save = () => { try { localStorage.setItem('techseba_demo_db', JSON.stringify(db)); } catch(e) { console.warn('Could not save demo data',e); } };

// DEMO DATA: create the initial local demonstration accounts and example tickets.
function seedDemo(){
  const a={id:'admin-demo',name:DEMO.ADMIN.name,phone:DEMO.ADMIN.phone,password:DEMO.ADMIN.password,role:'ADMIN',active:true};
  const th={id:'tech-demo-1',name:DEMO.TECH.name,phone:DEMO.TECH.phone,password:DEMO.TECH.password,role:'TECH',active:true,skills:DEMO.TECH.skills,info:'Hardware repair, laptop servicing and operating systems'};
  const th2={id:'tech-demo-2',name:DEMO.TECH2.name,phone:DEMO.TECH2.phone,password:DEMO.TECH2.password,role:'TECH',active:true,skills:DEMO.TECH2.skills,info:'Network, Wi-Fi and software support'};
  db={users:[a,th,th2],tickets:[],nextTicket:1}; save();
}
// STORAGE: load and save the browser-local demonstration database.
function load(){
  try { db=JSON.parse(localStorage.getItem('techseba_demo_db')||'null'); } catch(e) { db=null; }
  if(!db || !Array.isArray(db.users) || !Array.isArray(db.tickets)) seedDemo();
  if(!Number.isFinite(Number(db.nextTicket))) db.nextTicket=db.tickets.length+1;
  // Remove the old preloaded sample customer and its sample tickets from earlier builds.
  const oldSampleIds = db.users.filter(u=>String(u.name||'').toLowerCase()==='sample customer').map(u=>String(u.id));
  if(oldSampleIds.length){ db.users=db.users.filter(u=>!oldSampleIds.includes(String(u.id))); db.tickets=db.tickets.filter(x=>!oldSampleIds.includes(String(x.createdBy??x.by))); save(); }
  try { const id=localStorage.getItem('techseba_demo_user'); me=id?userById(id):null; if(me && !me.active)me=null; } catch(e){me=null;}
}
// FEEDBACK: show a temporary message at the bottom of the page.
function toast(message){let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el);}el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),3300);}
// ROUTING: switch between home, login, registration, dashboard, and ticket pages.
function go(v,id){view=v;currentId=id||null;errors={};render();window.scrollTo({top:0,behavior:'smooth'});}
function signIn(user){me=user;localStorage.setItem('techseba_demo_user',String(user.id));if(user.role==='CUSTOMER'&&(pendingCategory||pendingService)){view='newTicket';render();if(pendingService&&$('#serviceId')){$('#serviceId').value=pendingService;serviceChanged();}pendingCategory='';pendingService='';}else{view='dashboard';render();}}
function logout(){me=null;localStorage.removeItem('techseba_demo_user');go('home');}
// Builds the sticky site header. Public visitors always see separate Log in and Create account actions.
// Track ticket scrolls to a public lookup form; the customer verifies ownership with ticket ID + mobile number.
function header(){return `<header><div class="w bar"><a class="logo" onclick="go('home')" aria-label="TechSeba home">Tech<b>Seba</b></a><nav class="main-nav" aria-label="Main navigation"><a data-section="homeTop" class="${view==='home'?'active':''}" onclick="go('home')">${t('home')}</a><a data-section="services" onclick="scrollToHomeSection('services')">Services</a><a data-section="pricing" onclick="scrollToHomeSection('pricing')">${t('pricing')}</a><a data-section="trackPromo" onclick="scrollToHomeSection('trackPromo')">Track ticket</a>${me?`<a data-section="dashboard" class="${view==='dashboard'?'active':''}" onclick="go('dashboard')">${t('dashboard')}</a>`:''}</nav><span class="sp"></span>${me?`<span class="chip">${esc(me.name)} · ${me.role}</span><button class="btn s o" onclick="logout()">${t('logout')}</button>`:`<div class="header-auth"><button class="btn s o" onclick="go('login')">${t('login')}</button><button class="btn s" onclick="go('register')">${t('register')}</button></div>`}</div></header>`;}
// HOME NAVIGATION: scroll to a section and update the current menu underline.
function scrollToHomeSection(id){
  if(view!=='home')go('home');
  const scroll=()=>{
    const target=document.getElementById(id);
    if(!target)return;
    document.querySelectorAll('.main-nav a[data-section]').forEach(link=>link.classList.toggle('active',link.dataset.section===id));
    target.scrollIntoView({behavior:'smooth',block:'start'});
  };
  requestAnimationFrame(()=>requestAnimationFrame(scroll));
}
// NAVIGATION SCROLL SPY: highlight the home section currently visible on screen.
function setupNavScrollSpy(){
  const update=()=>{
    const links=[...document.querySelectorAll('.main-nav a[data-section]')];
    if(!links.length||view!=='home')return;
    const sections=['homeTop','services','pricing','trackPromo'].map(id=>document.getElementById(id)).filter(Boolean);
    let current='homeTop';
    const marker=window.scrollY+(document.querySelector('header')?.getBoundingClientRect().height||80)+36;
    sections.forEach(section=>{if(section.getBoundingClientRect().top+window.scrollY<=marker)current=section.id;});
    links.forEach(link=>link.classList.toggle('active',link.dataset.section===current));
  };
  if(!window.__techSebaNavSpy){window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);window.__techSebaNavSpy=true;}
  update();
}

// FORM BUILDERS: reusable labelled text inputs and password fields.
function field(id,label,type='text',value='',opts={}){return `<label for="${id}">${label}</label><input id="${id}" type="${type}" value="${esc(value)}" ${opts.placeholder?`placeholder="${esc(opts.placeholder)}"`:''} ${opts.required?'required':''} ${opts.autocomplete?`autocomplete="${opts.autocomplete}"`:''}>${errors[id]?`<small class="err">${errors[id]}</small>`:''}`;}
function passwordField(id,label,autocomplete='current-password'){return `<label for="${id}">${label}</label><div class="password-wrap"><input id="${id}" type="password" autocomplete="${autocomplete}" ${id==='password'?'':''}><button type="button" class="password-toggle" onclick="togglePassword('${id}',this)" aria-label="Show password">Show</button></div>${errors[id]?`<small class="err">${errors[id]}</small>`:''}`;}
function togglePassword(id,button){const input=document.getElementById(id);if(!input)return;const show=input.type==='password';input.type=show?'text':'password';button.textContent=show?'Hide':'Show';button.setAttribute('aria-label',show?'Hide password':'Show password');}
// Render the shared footer shown below each page.
function navFooter(){return `<footer>© ${new Date().getFullYear()} TechSeba · Local demonstration only</footer>`;}
function captureFormState(){
  return [...document.querySelectorAll('#app input, #app textarea, #app select')].map((el,index)=>({
    id:el.id||'',name:el.name||'',type:el.type||'',value:el.value,checked:!!el.checked,
    selected:el.multiple?[...el.selectedOptions].map(o=>o.value):null,index
  }));
}
// Put previously entered values back into the matching form controls.
function restoreFormState(state){
  if(!state)return;
  state.forEach(data=>{
    let el=data.id?document.getElementById(data.id):null;
    if(!el&&data.name){
      const group=[...document.querySelectorAll('#app [name]')].filter(node=>node.name===data.name);
      el=group.find(node=>node.type===data.type&&node.value===data.value)||group[data.index]||null;
    }
    if(!el)return;
    if(el.type==='checkbox'||el.type==='radio')el.checked=data.checked;
    else if(el.multiple&&data.selected)[...el.options].forEach(o=>o.selected=data.selected.includes(o.value));
    else el.value=data.value;
  });
}
// PAGE RENDERER: builds the selected page and restores typed values after validation.
function render(preserveForm=false){
  const saved=preserveForm?captureFormState():null;
  if(preserveForm&&view==='newTicket'){
    const c=document.getElementById('ticketCategory')?.value;
    if(c)pendingCategory=c;
    const sv=document.getElementById('serviceId')?.value;
    if(sv)pendingService=sv;
  }
  document.documentElement.lang='en';
  if(['dashboard','newTicket','ticket'].includes(view)&&!me)view='login';

  const isCustomerTicketModal = view==='ticket' && me?.role==='CUSTOMER';
  const pages={home:homePage,login:loginPage,register:registerPage,forgot:forgotPage,dashboard:dashboardPage,newTicket:newTicketPage,ticket:ticketPage};
  let pageContent;
  if(isCustomerTicketModal){
    pageContent=dashboardPage()+ticketPage();
  } else {
    pageContent=(pages[view]||homePage)();
  }
  $('#app').innerHTML=header()+`<main class="w app-main">${pageContent}</main>`+navFooter();
  restoreFormState(saved);

  if(view==='newTicket'){
    serviceChanged();
    togglePaymentPath();
    const cat=$('#ticketCategory')?.value;
    $('#deviceFields')?.classList.toggle('hidden',!['HARDWARE','OS'].includes(cat));
    toggleAddressFields();
  }
  setupNavScrollSpy();
}
// PUBLIC HOME PAGE: hero, service categories, prices, pickup information, and workflow.
function homePage(){
  const featured=SERVICES;
  return `<section class="home-hero" id="homeTop"><div class="home-copy"><span class="pill">BANGLADESH IT SUPPORT & REPAIR</span><h1>Computer or laptop trouble?<br><em>Get help without the hassle.</em></h1><p>Choose a service, request a callback if you are unsure, or pay for a known service and let TechSeba arrange a technician.</p><div class="home-actions"><button class="btn" onclick="go(me?'newTicket':'login')">${t('heroCta')} →</button><button class="btn o" onclick="document.getElementById('pricing').scrollIntoView({behavior:'smooth'})">${t('heroSecondary')}</button></div><div class="home-points"><span>✓ Pay now or request a call</span><span>✓ Pickup and return options</span><span>✓ Ticket tracking</span></div></div><div class="home-preview"><div class="preview-top"><span>TECHSEBA SERVICE REQUEST</span><span class="live-tag">● ONLINE REQUESTS</span></div><div class="preview-stat-grid"><div><small>Service options</small><b>15+</b></div><div><small>Payment paths</small><b>2</b></div><div><small>Ticket updates</small><b>24/7</b></div></div><div class="preview-ticket"><div class="preview-ticket-head"><b>Service request preview</b><span class="chip ok">Trackable</span></div><div class="preview-item"><span class="preview-symbol">⌘</span><div><b>Windows installation</b><small>OS setup · laptop / desktop</small></div><strong>৳1,500</strong></div><div class="preview-progress"><i></i><i></i><i></i><i></i></div><div class="preview-steps"><span>Submit</span><span>Payment check</span><span>Technician</span><span>Complete</span></div></div><div class="preview-note">A technician assignment target of <b>within 1 hour</b> applies after service confirmation and payment verification.</div></div></section>
  <section class="home-section" id="services"><div class="section-title"><div><span class="eyebrow">CHOOSE WHAT YOU NEED</span><h2>Practical support for everyday devices.</h2></div><p>Start with a service category. If you are not sure what is wrong, request a call instead of paying upfront.</p></div><div class="grid service-grid"><button class="card service-tile" onclick="startCategory('HARDWARE')"><span>🖥️</span><b>Hardware repair</b><small>Diagnosis, cleaning, RAM/SSD and component issues</small><i>Start request →</i></button><button class="card service-tile" onclick="startCategory('SOFTWARE')"><span>🧩</span><b>Software support</b><small>Software setup, driver installation and malware cleanup</small><i>Start request →</i></button><button class="card service-tile" onclick="startCategory('NETWORK')"><span>📶</span><b>Network & Wi-Fi</b><small>Router setup, internet and connectivity problems</small><i>Start request →</i></button><button class="card service-tile" onclick="startCategory('OS')"><span>⚙️</span><b>Operating system</b><small>Windows/Linux installation, drivers and setup</small><i>Start request →</i></button></div></section>
  <section class="home-section" id="pricing"><div class="section-title"><div><span class="eyebrow">CLEAR STARTING PRICES</span><h2>Popular service prices.</h2></div><p>Prices are in Bangladeshi Taka. Parts, licensed software and complex repairs are quoted separately before work begins.</p></div><div class="grid price-grid">${featured.map(s=>priceCard(s)).join('')}</div><div class="price-footnote">${t('licenseNote')} ${t('partsNote')}</div></section>
  <section class="home-section logistics-strip"><div><span class="eyebrow">DEVICE PICKUP & RETURN</span><h2>Can’t bring your laptop or PC?</h2><p>Choose TechSeba pickup from your address, send/drop off the device at the service point, or request delivery after repair. Availability and transport charges are confirmed for your area.</p></div><div class="logistics-badges"><span>🚚 Pickup</span><span>📦 Send to service point</span><span>🏠 Return delivery</span></div></section>
  <section class="home-section how-strip" id="how"><div class="section-title"><div><span class="eyebrow">HOW TECHSEBA WORKS</span><h2>Choose the support path that suits you.</h2></div></div><div class="grid three-grid"><div class="card"><b class="step-no">01</b><h3>Describe and choose</h3><p>Select a known service and price, or submit a callback request if you need help identifying the issue.</p></div><div class="card"><b class="step-no">02</b><h3>Confirm and pay</h3><p>For callback requests, our team confirms the service and quote. Pay using the available method and submit the transaction reference.</p></div><div class="card"><b class="step-no">03</b><h3>Get assigned</h3><p>After payment verification, the admin chooses and assigns a suitable technician. Target: within 1 hour.</p></div></div></section>
  <!-- PUBLIC TICKET TRACKER: ticket ID and registered contact number are required; no account login is needed. -->
  <section class="track-promo track-public" id="trackPromo"><div class="track-public-copy"><span class="eyebrow">ALREADY HAVE A REQUEST?</span><h2>Track your service ticket.</h2><p>Enter your ticket ID and the mobile number used for the request. You do not need to log in.</p></div><div class="track-public-form"><label for="publicTrackId">Ticket ID</label><input id="publicTrackId" placeholder="e.g. TS-2026-00041" autocomplete="off"><label for="publicTrackPhone">Contact mobile number</label><input id="publicTrackPhone" type="tel" placeholder="017XXXXXXXX" inputmode="numeric" autocomplete="tel"><button class="btn" onclick="trackTicketPublic()">Track ticket →</button><small id="publicTrackFeedback" class="mu" aria-live="polite"></small></div><div id="publicTrackResult" class="public-track-result" aria-live="polite"></div></section>
  <section class="home-cta"><div><span class="eyebrow">NEED TECHNICAL HELP?</span><h2>Let’s get your device working again.</h2><p>Submit a service request now. You can pay now or ask us to call first.</p></div><button class="btn light" onclick="go(me?'newTicket':'register')">Start a request →</button></section>`;
}
// PUBLIC TICKET LOOKUP: verify both the ticket ID and the request contact number before showing status.
// This is a front-end demo lookup; a live deployment must perform the same check on the server.
function trackTicketPublic(){
  const ticketId=($('#publicTrackId')?.value||'').trim().toUpperCase();
  const phone=normPhone($('#publicTrackPhone')?.value||'');
  const feedback=$('#publicTrackFeedback');
  const result=$('#publicTrackResult');
  if(feedback)feedback.textContent='';
  if(result)result.innerHTML='';
  if(!ticketId||!validPhone(phone)){if(feedback)feedback.textContent='Enter a valid ticket ID and Bangladeshi mobile number.';return;}
  const ticket=db.tickets.find(x=>String(x.ticketNo||'').toUpperCase()===ticketId);
  const owner=ticket?userById(ticket.createdBy):null;
  const registeredPhone=normPhone(owner?.phone||'');
  const contactPhone=normPhone(ticket?.contactPhone||'');
  if(!ticket||!(phone===registeredPhone||phone===contactPhone)){
    if(feedback)feedback.textContent='No matching ticket was found. Check the ticket ID and contact number.';
    return;
  }
  const assigned=ticket.assignedTo?userName(ticket.assignedTo):'Not yet assigned';
  const timeline=(ticket.history||[]).slice().sort((a,b)=>a.at-b.at).map(item=>`<div class="public-track-step"><span></span><div><b>${esc(statusLabel(item.status))}</b><small>${dateTime(item.at)}</small>${item.note?`<p>${esc(item.note)}</p>`:''}</div></div>`).join('');
  result.innerHTML=`<div class="public-track-card"><div class="public-track-card-head"><div><small>${esc(ticket.ticketNo)} · ${esc(ticket.category==='OS'?'Operating system':ticket.category)}</small><h3>${esc(ticket.title)}</h3></div>${statusChip(ticket.status)}</div><p>${esc(ticket.description||'')}</p><div class="public-track-meta"><div><small>Assigned technician</small><b>${esc(assigned)}</b></div><div><small>Request created</small><b>${dateTime(ticket.createdAt)}</b></div><div><small>Service price</small><b>${ticket.price==null?'To be confirmed':money(ticket.price)}</b></div></div><h4>Ticket progress</h4>${timeline||'<p class="mu">No updates have been added yet.</p>'}<p class="mu public-track-privacy">For privacy, ticket details are shown only after the contact number matches the request.</p></div>`;
  result.scrollIntoView({behavior:'smooth',block:'nearest'});
}
// Convert internal ticket states into readable labels for the public tracking timeline.
function statusLabel(status){const labels={CALLBACK_REQUESTED:'Callback requested',QUOTE_SENT:'Quote sent',PAYMENT_REVIEW:'Payment under review',ASSIGNMENT_PENDING:'Payment verified — awaiting technician assignment',ASSIGNED:'Technician assigned',IN_PROGRESS:'In progress',WAITING_CUSTOMER:'Waiting for customer',RESOLVED:'Resolved',CLOSED:'Closed',CANCELLED:'Cancelled',NEW:'New request'};return labels[status]||status;}

// Render one service price card in the price list.
function priceCard(s){return `<div class="card price-card"><div class="price-label">${t(s.cat==='OS'?'os':s.cat.toLowerCase())}</div><b>${t(s.name)}</b><div class="price-amount">${s.price==null?t('quote'):money(s.price)+(s.kind==='from'?'+':'')}</div><small>${s.kind==='quote'?'Final price after inspection':(s.note||'Service labour charge; parts extra where applicable.')}</small><button class="btn s o" onclick="startService('${s.id}')">${t('choose')} →</button></div>`;}
function startCategory(cat){pendingCategory=cat;pendingService='';go(me?'newTicket':'login');}
function startService(id){const s=SERVICE_PRICE(id);pendingCategory=s?.cat||'';pendingService=id;go(me?'newTicket':'login');if(me){setTimeout(()=>{const e=$('#serviceId');if(e){e.value=id;serviceChanged();}},20);pendingService='';}}
// LOGIN PAGE: choose Customer / Technician / Admin, enter credentials, or use demo access.
function loginPage(){
  return `<section class="split"><div class="dark"><span class="pill">● TECHSEBA SUPPORT DESK</span><h1>${t('loginHeadline')}</h1><p>${t('loginText')}</p><div class="stp"><b>1</b><div>Submit your request<small>Choose a fixed-price service or ask for a callback.</small></div></div><div class="stp"><b>2</b><div>Confirm the service<small>Pay now or approve the quote after our call.</small></div></div><div class="stp"><b>3</b><div>Get technician support<small>Our admin reviews the request and assigns the right technician.</small></div></div><div class="login-sla">✓ Technician assignment target: within 1 hour after confirmation and payment verification.</div></div><div class="side"><h2>Welcome back</h2><p class="mu">Sign in to manage your TechSeba service requests.</p><div class="tabs">${ROLES.map(r=>`<button type="button" class="${roleChoice===r?'on':''}" onclick="roleChoice='${r}';render(true)">${r==='CUSTOMER'?'Customer':r==='TECH'?'Technician':'Admin'}</button>`).join('')}</div>${field('loginPhone','Mobile number','tel','',{placeholder:'017XXXXXXXX'})}${passwordField('loginPassword','Password')}<p class="form-links"><a onclick="go('forgot')">Forgot password?</a><span></span></p><button class="btn full" onclick="doLogin()">Log in as ${roleChoice==='CUSTOMER'?'Customer':roleChoice==='TECH'?'Technician':'Admin'}</button><p class="mu center">New to TechSeba? <a onclick="go('register')">Create a customer account</a></p><div class="demo-box"><b>Local demo access — testing only</b><div class="demo-row"><span><strong>Technician · Hardware / OS</strong><small>01722222222 · demo123</small></span><button type="button" class="btn s o" onclick="useDemoAccount('TECH')">Use</button></div><div class="demo-row"><span><strong>Technician · Network / Software</strong><small>01744444444 · demo123</small></span><button type="button" class="btn s o" onclick="useDemoAccount('TECH2')">Use</button></div><div class="demo-row"><span><strong>Admin</strong><small>01733333333 · demo123</small></span><button type="button" class="btn s o" onclick="useDemoAccount('ADMIN')">Use</button></div><small>Customer: create your own account. No sample customer is preloaded.</small></div></div></section>`;
}
// CUSTOMER REGISTRATION: create a customer account with a role-specific mobile login.
function registerPage(){return `<section class="card form-card"><span class="eyebrow">JOIN TECHSEBA</span><h1>Create your customer account</h1><p class="mu">Use a Bangladeshi mobile number. The same number may also belong to a Technician or Admin account; each role has separate credentials.</p>${field('regName','Full name')}${field('regPhone','Mobile number','tel','',{placeholder:'017XXXXXXXX'})}${passwordField('regPassword','Create password','new-password')}<button class="btn full" onclick="registerCustomer()">Create account</button><p class="center mu">Already registered? <a onclick="go('login')">Log in</a></p><div class="notice">${t('authDemo')}</div></section>`;}
// PASSWORD RECOVERY: demo OTP flow; production must send a real SMS code.
function forgotPage(){return `<section class="card form-card"><span class="eyebrow">ACCOUNT RECOVERY</span><h1>Reset your password</h1><p class="mu">Choose the account role and enter the mobile number registered for that role.</p><label for="resetRole">Account role</label><select id="resetRole">${ROLES.map(r=>`<option value="${r}" ${r===(forgotState?.role||roleChoice)?'selected':''}>${r==='CUSTOMER'?'Customer':r==='TECH'?'Technician':'Admin'}</option>`).join('')}</select>${field('resetPhone','Registered mobile number','tel','',{placeholder:'017XXXXXXXX'})}${forgotState?`<div class="notice success">Demo verification code: <b>${OTP_DEMO}</b>. In production, this must be sent by SMS after server-side validation.</div>${field('resetCode','Verification code')}${passwordField('resetNewPassword','New password','new-password')}<button class="btn full" onclick="completeReset()">Verify code and reset password</button>`:`<button class="btn full" onclick="startReset()">Send verification code</button>`}<p class="center mu"><a onclick="forgotState=null;go('login')">Back to login</a></p></section>`;}
function useDemoAccount(role){
  const account=DEMO[role];if(!account)return;
  roleChoice=role==='ADMIN'?'ADMIN':'TECH';render();
  $('#loginPhone').value=account.phone;$('#loginPassword').value=account.password;
  toast(`${role==='ADMIN'?'Admin':'Technician'} demo credentials filled in.`);
}
// AUTHENTICATION DEMO: validate the selected role, phone number, and password locally.
function doLogin(){const p=normPhone($('#loginPhone')?.value),pw=$('#loginPassword')?.value||'';errors={};if(!validPhone(p))errors.loginPhone=t('invalidPhone');const u=db.users.find(x=>x.role===roleChoice&&normPhone(x.phone)===p&&x.active!==false);if(!u||u.password!==pw){errors.loginPassword=t('invalidLogin');render(true);if($('#loginPhone'))$('#loginPhone').value=p;if($('#loginPassword'))$('#loginPassword').value=pw;return;}signIn(u);}
// ACCOUNT CREATION: validate fields and create a customer account in local demo storage.
function registerCustomer(){const name=$('#regName').value.trim(),phone=normPhone($('#regPhone').value),password=$('#regPassword').value;errors={};if(!name)errors.regName=t('required');if(!validPhone(phone))errors.regPhone=t('invalidPhone');if(password.length<8)errors.regPassword=t('passwordLength');if(db.users.some(u=>u.role==='CUSTOMER'&&normPhone(u.phone)===phone))errors.regPhone=t('duplicateRole');if(Object.keys(errors).length){render(true);return;}const u={id:makeId(),name,phone,password,role:'CUSTOMER',active:true,createdAt:now()};db.users.push(u);save();signIn(u);}
function startReset(){const role=$('#resetRole').value,phone=normPhone($('#resetPhone').value),u=db.users.find(x=>x.role===role&&normPhone(x.phone)===phone);if(!validPhone(phone)||!u){toast(t('resetFail'));return;}forgotState={role,phone};render();}
function completeReset(){const code=$('#resetCode').value,newPw=$('#resetNewPassword').value;if(!forgotState||code!==OTP_DEMO||newPw.length<8){toast(t('resetFail'));return;}const u=db.users.find(x=>x.role===forgotState.role&&normPhone(x.phone)===forgotState.phone);if(!u){toast(t('resetFail'));return;}u.password=newPw;save();forgotState=null;roleChoice=u.role;toast(t('resetSuccess'));go('login');}
// Build the service dropdown options for the selected category.
function serviceOptions(cat,selected=''){const items=cat==='HARDWARE'?SERVICES.filter(s=>s.id==='diagnosis'):SERVICES.filter(s=>s.cat===cat);return items.map(s=>`<option value="${s.id}" ${s.id===selected?'selected':''}>${t(s.name)} — ${s.price==null?t('quote'):money(s.price)+(s.kind==='from'?'+':'')}</option>`).join('');}
// SERVICE REQUEST FORM: category, service, price, payment/callback, and device handover.
function newTicketPage(){
  const initialCat=pendingCategory||'HARDWARE';const defaultService=SERVICES.find(s=>s.cat===initialCat)?.id||'diagnosis';
  return `<section class="card form-card wide-form"><span class="eyebrow">NEW SERVICE REQUEST</span><h1>Create a service request</h1><p class="mu">You can submit without paying if you need help identifying the problem.</p><div class="form-grid"><div><label for="ticketCategory">Category</label><select id="ticketCategory" onchange="changeCategory()">${CATEGORIES.map(c=>`<option value="${c}" ${c===initialCat?'selected':''}>${t(c.toLowerCase())}</option>`).join('')}</select></div><div><label for="serviceId">Service</label><select id="serviceId" onchange="serviceChanged()">${serviceOptions(initialCat,pendingService)}</select></div><div><label for="device">Device</label><select id="device">${DEVICES.map(d=>`<option value="${d}">${({LAPTOP:'Laptop',DESKTOP:'Desktop PC',PRINTER:'Printer',ROUTER:'Router',OTHER:'Other device'})[d]}</option>`).join('')}</select></div><div>${field('contactPhone','Contact mobile number','tel',me.phone)}</div></div><div id="selectedPrice" class="selected-price"></div>${field('ticketTitle','Problem title') }<label for="ticketDescription">Describe the problem</label><textarea id="ticketDescription" rows="4" placeholder="Tell us what happened, when it started and any error message you see."></textarea>${errors.ticketDescription?`<small class="err">${errors.ticketDescription}</small>`:''}<h2>How would you like to proceed?</h2><div class="choice-grid"><label class="choice"><input type="radio" name="path" value="PAY_NOW" checked onchange="togglePaymentPath()"><span><b>Pay now</b><small>I know the service and can describe the issue clearly. After payment is verified, an admin will choose and assign your technician.</small></span></label><label class="choice"><input type="radio" name="path" value="CALL_FIRST" onchange="togglePaymentPath()"><span><b>Submit without payment — call me first</b><small>I need help identifying the issue or confirming the right service and price.</small></span></label></div><div id="payNowFields"><h2>Payment information</h2><div class="notice">Merchant number: <b>${MERCHANT_PLACEHOLDER}</b><br>This is a demo placeholder. Configure a verified TechSeba merchant account before launch.</div><label for="paymentMethod">Payment method</label><select id="paymentMethod"><option value="BKASH">bKash</option><option value="NAGAD">Nagad</option></select>${field('transactionId','Transaction ID')}<small class="mu">Never provide your PIN or OTP. Payment is manually verified in this prototype.</small></div><div id="callFields" class="notice hidden">You can submit this request now without paying. TechSeba will call to clarify the problem, confirm the service and send a quote. You can approve and pay from your ticket page.</div><div id="deviceFields" class="device-box"><h2>Device pickup / return</h2><p class="mu">Available for Hardware and Operating System services.</p><label for="handover">How will TechSeba receive the device?</label><select id="handover" onchange="toggleAddressFields()"><option value="PICKUP">TechSeba picks it up from my address</option><option value="SEND_TO_CENTER">I will send / drop off the device at TechSeba</option></select><label for="returnMethod">How should we return the device?</label><select id="returnMethod" onchange="toggleAddressFields()"><option value="DELIVERY">Deliver the repaired device to my address</option><option value="COLLECT">I will collect it from TechSeba</option></select><div id="addressFields">${field('serviceArea','Area / city','text','',{placeholder:'e.g. Chattogram, Panchlaish'})}${field('serviceAddress','Pickup / delivery address','text','',{placeholder:'House, road, area and landmark'})}</div><small class="mu">${t('pickupFee')} Transport charges will be confirmed before collection or dispatch.</small></div><button class="btn full submit-ticket" onclick="createTicket()">Submit service request</button><p class="notice success">${t('oneHour')}</p></section>`;
}
// Update the available services when the customer changes category.
function changeCategory(){const cat=$('#ticketCategory').value;$('#serviceId').innerHTML=serviceOptions(cat);serviceChanged();$('#deviceFields').classList.toggle('hidden',!['HARDWARE','OS'].includes(cat));}
function serviceChanged(){const s=SERVICE_PRICE($('#serviceId')?.value);const box=$('#selectedPrice');if(box&&s){box.innerHTML=`<b>${t('price')}: ${s.price==null?t('quote'):money(s.price)+(s.kind==='from'?'+':'')}</b><small>${esc(s.note||t('partsNote'))}</small>`;if(s.price==null){const call=document.querySelector('input[name="path"][value="CALL_FIRST"]');if(call){call.checked=true;togglePaymentPath();}}}}
function togglePaymentPath(){const path=document.querySelector('input[name="path"]:checked')?.value||'PAY_NOW';$('#payNowFields').classList.toggle('hidden',path!=='PAY_NOW');$('#callFields').classList.toggle('hidden',path!=='CALL_FIRST');}
// Show address inputs when pickup or delivery is selected.
function toggleAddressFields(){const hand=$('#handover')?.value,ret=$('#returnMethod')?.value;const show=hand==='PICKUP'||ret==='DELIVERY';$('#addressFields')?.classList.toggle('hidden',!show);}
function createTicket(){
  const cat=$('#ticketCategory').value,service=SERVICE_PRICE($('#serviceId').value),path=document.querySelector('input[name="path"]:checked').value,phone=normPhone($('#contactPhone').value),title=$('#ticketTitle').value.trim(),description=$('#ticketDescription').value.trim();errors={};
  if(!title)errors.ticketTitle=t('required');if(!description)errors.ticketDescription=t('required');if(!validPhone(phone))errors.contactPhone=t('invalidPhone');
  if(path==='PAY_NOW'&&(!service||service.price==null||service.kind==='quote'))errors.serviceId=t('serviceRequired');
  if(path==='PAY_NOW'&&!$('#transactionId').value.trim())errors.transactionId=t('required');
  const deviceRequired=['HARDWARE','OS'].includes(cat),handover=deviceRequired?$('#handover').value:'NOT_REQUIRED',returnMethod=deviceRequired?$('#returnMethod').value:'NOT_REQUIRED';
  const area=$('#serviceArea')?.value.trim()||'',address=$('#serviceAddress')?.value.trim()||'';
  if(deviceRequired&&(handover==='PICKUP'||returnMethod==='DELIVERY')&&(!area||!address)){errors.serviceAddress=t('required');}
  if(Object.keys(errors).length){render(true);return;}
  const id=makeId(),ticketNo=`TS-${new Date().getFullYear()}-${String(db.nextTicket++).padStart(5,'0')}`;
  const ticket={id,ticketNo,createdBy:me.id,createdAt:now(),category:cat,serviceId:service?.id||'',serviceName:service?service.name:'',device:$('#device').value,title,description,contactPhone:phone,path,price:service?.price??null,priceKind:service?.kind||'quote',quote:null,payment:path==='PAY_NOW'?{method:$('#paymentMethod').value,transactionId:$('#transactionId').value.trim(),amount:service.price,status:'UNDER_REVIEW',submittedAt:now()}:null,status:path==='PAY_NOW'?'PAYMENT_REVIEW':'CALLBACK_REQUESTED',assignedTo:null,assignedAt:null,callback:{status:path==='CALL_FIRST'?'REQUESTED':'NOT_REQUIRED',attempts:0,note:''},handover,returnMethod,area,address,history:[],messages:[],resolution:''};
  ticket.history.push({status:ticket.status,by:me.id,at:now(),note:path==='PAY_NOW'?'Payment reference submitted for verification.':'Customer requested a call before confirming the service.'});db.tickets.push(ticket);save();pendingCategory='';go('ticket',id);toast(`${t('submitted')} ${ticketNo}`);
}
// Return only the tickets visible to the currently signed-in role.
function myTickets(){if(me.role==='ADMIN')return tickets();if(me.role==='TECH')return tickets().filter(x=>String(x.assignedTo)===String(me.id));return tickets().filter(x=>String(x.createdBy)===String(me.id));}
function addHistory(ticket,status,note=''){ticket.status=status;ticket.history.push({status,by:me?.id||'SYSTEM',at:now(),note});}
function statsCards(L){const count=s=>L.filter(x=>s.includes(x.status)).length;return `<div class="grid stats-cards"><div class="card"><small>${t('total')}</small><b>${L.length}</b></div><div class="card"><small>${t('awaitingCall')}</small><b>${count(['CALLBACK_REQUESTED'])}</b></div><div class="card"><small>${t('awaitingPayment')}</small><b>${count(['PAYMENT_REVIEW'])}</b></div><div class="card"><small>${t('active')}</small><b>${count(['ASSIGNED','IN_PROGRESS','WAITING_CUSTOMER'])}</b></div><div class="card"><small>${t('done')}</small><b>${count(['RESOLVED','CLOSED'])}</b></div></div>`;}
// ROLE DASHBOARDS: show the customer, technician, or admin workspace.
function dashboardPage(){
  const L=myTickets();
  if(me.role==='CUSTOMER'){
    const active=L.filter(x=>!CLOSED.includes(x.status)).length;
    const resolved=L.filter(x=>['RESOLVED','CLOSED'].includes(x.status)).length;
    return `<div class="customer-dashboard">
      <div class="dash-title">
        <div><span class="eyebrow">CUSTOMER WORKSPACE</span><h1>Welcome, ${esc(me.name)}</h1><p class="mu">Keep track of your service requests, technician updates and solutions.</p></div>
        <button class="btn" onclick="go('newTicket')">+ New service request</button>
      </div>
      <div class="grid customer-summary">
        <div class="card customer-summary-card"><small>All requests</small><b>${String(L.length).padStart(2,'0')}</b><span>Every request in one place</span></div>
        <div class="card customer-summary-card"><small>Open requests</small><b>${String(active).padStart(2,'0')}</b><span>Being reviewed or handled</span></div>
        <div class="card customer-summary-card"><small>Resolved</small><b>${String(resolved).padStart(2,'0')}</b><span>Completed service requests</span></div>
      </div>
      ${customerTicketPanel(L)}
      <section class="customer-help-section">
        <div><span class="eyebrow">NEED MORE HELP?</span><h2>What can we help with?</h2><p class="mu">Start another request or choose a service to see its details.</p></div>
        <div class="customer-help-links">
          <button class="customer-help-tile" onclick="startCategory('HARDWARE')"><span>▣</span><b>Hardware</b><small>Diagnosis and repair</small></button>
          <button class="customer-help-tile" onclick="startCategory('SOFTWARE')"><span>⌘</span><b>Software</b><small>Installation and support</small></button>
          <button class="customer-help-tile" onclick="startCategory('NETWORK')"><span>⌁</span><b>Network</b><small>Wi-Fi and connectivity</small></button>
          <button class="customer-help-tile" onclick="startCategory('OS')"><span>▱</span><b>Operating system</b><small>Windows and Linux setup</small></button>
        </div>
      </section>
    </div>`;
  }
  if(me.role==='TECH')return `<div class="dash-title"><div><span class="eyebrow">TECHNICIAN WORKSPACE</span><h1>Welcome, ${esc(me.name)}</h1><p class="mu">Review your assigned service jobs and update progress.</p></div></div>${statsCards(L)}<h2>Assigned jobs</h2>${ticketTable(L,true)}`;
  const calls=tickets().filter(x=>x.status==='CALLBACK_REQUESTED'),payments=tickets().filter(x=>x.status==='PAYMENT_REVIEW'),assignments=tickets().filter(x=>x.status==='ASSIGNMENT_PENDING'),tab=adminTab;
  return `<div class="dash-title"><div><span class="eyebrow">ADMIN CONTROL CENTER</span><h1>Welcome, ${esc(me.name)}</h1><p class="mu">Manage customer calls, payment review, technician allocation and service operations.</p></div></div>${statsCards(tickets())}<div class="tabs admin-tabs">${[['calls','Call requests'],['payments','Payment review'],['assign','Needs assignment'],['all','All tickets'],['techs','Technicians'],['reports','Reports']].map(([v,l])=>`<button class="${tab===v?'on':''}" onclick="adminTab='${v}';render()">${l}</button>`).join('')}</div>${tab==='calls'?adminCallTable(calls):tab==='payments'?adminPaymentTable(payments):tab==='assign'?adminAssignmentTable(assignments):tab==='all'?ticketTable(tickets(),true):tab==='techs'?adminTechnicians():adminReports()}`;
}

// Group detailed ticket statuses into simple customer-facing stages.
function customerStatusGroup(status){
  if(['IN_PROGRESS','WAITING_CUSTOMER','ASSIGNED'].includes(status))return 'progress';
  if(['RESOLVED','CLOSED'].includes(status))return 'resolved';
  if(status==='CANCELLED')return 'cancelled';
  return 'pending';
}
// Convert an internal status into readable customer-facing wording.
function customerStatusText(status){
  const labels={
    NEW:'Pending',CALLBACK_REQUESTED:'Pending',QUOTE_SENT:'Quote ready',
    PAYMENT_REVIEW:'Payment review',ASSIGNMENT_PENDING:'Pending assignment',
    ASSIGNED:'Assigned',IN_PROGRESS:'In progress',WAITING_CUSTOMER:'Your response needed',
    RESOLVED:'Resolved',CLOSED:'Closed',CANCELLED:'Cancelled'
  };
  return labels[status]||status.replaceAll('_',' ').toLowerCase();
}
// Render the colored status label used in the customer ticket list.
function customerStatusTag(status){
  const group=customerStatusGroup(status);
  return `<span class="customer-status-tag ${group}"><i></i>${customerStatusText(status)}</span>`;
}
// Choose a small visual marker for a ticket category.
function customerCategoryMark(category){
  const marks={HARDWARE:'▣',SOFTWARE:'‹›',NETWORK:'⌁',OS:'▱',OTHER:'◉'};
  return marks[category]||'◉';
}
// Create initials for a customer or technician avatar.
function initials(name){
  return String(name||'').trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'—';
}
// Change the selected ticket status filter.
function setCustomerTicketFilter(filter){
  customerTicketFilter=filter;
  render();
}
// Apply the customer ticket search text to the ticket list.
function applyCustomerTicketSearch(){
  customerTicketSearch=$('#customerTicketSearch')?.value||'';
  const query=customerTicketSearch.trim().toLowerCase();
  let visible=0;
  document.querySelectorAll('.customer-ticket-row').forEach(row=>{
    const state=row.dataset.state||'';
    const text=row.dataset.search||'';
    const matchesState=customerTicketFilter==='ALL'
      ||(customerTicketFilter==='IN_PROGRESS'&&state==='progress')
      ||(customerTicketFilter==='RESOLVED'&&state==='resolved');
    const matchesText=!query||text.includes(query);
    const show=matchesState&&matchesText;
    row.classList.toggle('hidden',!show);
    if(show)visible++;
  });
  const count=$('#customerTicketShowing');
  if(count)count.textContent=`Showing ${visible} of ${document.querySelectorAll('.customer-ticket-row').length}`;
  const empty=$('#customerTicketNoResults');
  if(empty)empty.classList.toggle('hidden',visible!==0);
}
// CUSTOMER TICKET LIST: searchable/filterable tickets styled from the supplied references.
function customerTicketPanel(L){
  const sorted=L.slice().sort((a,b)=>b.createdAt-a.createdAt);
  const query=customerTicketSearch.trim().toLowerCase();
  const matching=sorted.filter(x=>{
    const state=customerStatusGroup(x.status);
    const stateOk=customerTicketFilter==='ALL'
      ||(customerTicketFilter==='IN_PROGRESS'&&state==='progress')
      ||(customerTicketFilter==='RESOLVED'&&state==='resolved');
    const searchText=[x.ticketNo,x.title,x.category,x.serviceName,userName(x.assignedTo)].join(' ').toLowerCase();
    return stateOk&&(!query||searchText.includes(query));
  });
  const countLabel=String(L.length).padStart(2,'0');
  const rows=sorted.map(x=>{
    const group=customerStatusGroup(x.status);
    const tech=x.assignedTo?userName(x.assignedTo):'Unassigned';
    const techInitials=x.assignedTo?initials(tech):'—';
    const searchText=[x.ticketNo,x.title,x.category,x.serviceName,tech].join(' ').toLowerCase();
    const stateOk=customerTicketFilter==='ALL'
      ||(customerTicketFilter==='IN_PROGRESS'&&group==='progress')
      ||(customerTicketFilter==='RESOLVED'&&group==='resolved');
    const searchOk=!query||searchText.includes(query);
    return `<tr class="customer-ticket-row ${stateOk&&searchOk?'':'hidden'}" data-state="${group}" data-search="${esc(searchText)}" onclick="go('ticket','${x.id}')" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();go('ticket','${x.id}')}">
      <td><div class="customer-issue-cell"><span class="customer-category-icon ${x.category.toLowerCase()}">${customerCategoryMark(x.category)}</span><span class="customer-issue-copy"><small>${esc(x.ticketNo)} <i>·</i> ${esc(x.category==='OS'?'Operating system':x.category.charAt(0)+x.category.slice(1).toLowerCase())}</small><b>${esc(x.title)}</b></span></div></td>
      <td>${customerStatusTag(x.status)}</td>
      <td><div class="customer-tech-cell">${x.assignedTo?`<span class="customer-tech-avatar">${esc(techInitials)}</span><b>${esc(tech)}</b>`:`<span class="customer-unassigned">Unassigned</span>`}</div></td>
      <td><button class="customer-row-open" aria-label="View ${esc(x.ticketNo)} details" onclick="event.stopPropagation();go('ticket','${x.id}')">↗</button></td>
    </tr>`;
  }).join('');
  return `<section class="customer-ticket-panel">
    <div class="customer-ticket-heading">
      <div><h2>Your support tickets <span class="customer-count">${countLabel}</span></h2><p>A quick look at where things stand.</p></div>
      <button class="customer-view-all" onclick="setCustomerTicketFilter('ALL')">View all <span>↗</span></button>
    </div>
    <div class="customer-ticket-toolbar">
      <div class="customer-ticket-filters">
        <button class="${customerTicketFilter==='ALL'?'active':''}" onclick="setCustomerTicketFilter('ALL')">All tickets</button>
        <button class="${customerTicketFilter==='IN_PROGRESS'?'active':''}" onclick="setCustomerTicketFilter('IN_PROGRESS')">In progress</button>
        <button class="${customerTicketFilter==='RESOLVED'?'active':''}" onclick="setCustomerTicketFilter('RESOLVED')">Resolved</button>
      </div>
      <label class="customer-ticket-search"><span>⌕</span><input id="customerTicketSearch" value="${esc(customerTicketSearch)}" placeholder="Search tickets..." oninput="applyCustomerTicketSearch()" aria-label="Search tickets"></label>
    </div>
    <div class="customer-ticket-table-wrap">
      ${sorted.length?`<table class="customer-ticket-table"><thead><tr><th>TICKET / ISSUE</th><th>STATUS</th><th>TECHNICIAN</th><th></th></tr></thead><tbody>${rows}</tbody></table>`:`<div class="customer-ticket-empty"><span>◎</span><b>No support tickets yet</b><p>Your service requests will appear here after you submit one.</p><button class="btn" onclick="go('newTicket')">Create your first request →</button></div>`}
      ${sorted.length?`<div id="customerTicketNoResults" class="customer-ticket-empty ${matching.length?'hidden':''}"><b>No matching tickets</b><p>Try another search or choose a different filter.</p></div>`:''}
    </div>
    <div class="customer-ticket-footer"><span><i></i> Every ticket is a step closer to a solution.</span><span id="customerTicketShowing">Showing ${matching.length} of ${sorted.length}</span></div>
  </section>`;
}
// Render the shared ticket table used by staff dashboards.
function ticketTable(L,showAction){if(!L.length)return `<div class="card empty-state">${t('none')}</div>`;return `<div class="card scroll"><table><thead><tr><th>Ticket</th><th>Customer</th><th>Service</th><th>Created</th><th>Payment</th><th>Status</th><th></th></tr></thead><tbody>${L.slice().sort((a,b)=>b.createdAt-a.createdAt).map(x=>`<tr><td><b>${x.ticketNo}</b></td><td>${esc(userName(x.createdBy))}</td><td>${esc(t(x.serviceName)||x.category)}</td><td>${dateTime(x.createdAt)}</td><td>${paymentLabel(x)}</td><td>${statusChip(x.status)}</td><td><button class="btn s" onclick="go('ticket','${x.id}')">Details</button></td></tr>`).join('')}</tbody></table></div>`;}
function paymentLabel(x){if(!x.payment)return x.path==='CALL_FIRST'?'Not paid — call first':'—';return x.payment.status==='VERIFIED'?'Verified':x.payment.status==='REJECTED'?'Rejected':'Review';}
function statusChip(s){const labels={CALLBACK_REQUESTED:'Call requested',QUOTE_SENT:'Quote sent',PAYMENT_REVIEW:'Payment review',ASSIGNED:'Assigned',ASSIGNMENT_PENDING:'Assignment pending',IN_PROGRESS:'In progress',WAITING_CUSTOMER:'Waiting for customer',RESOLVED:'Resolved',CLOSED:'Closed',CANCELLED:'Cancelled',NEW:'New'};const color=['RESOLVED','CLOSED','ASSIGNED'].includes(s)?'ok':['CALLBACK_REQUESTED','QUOTE_SENT','PAYMENT_REVIEW','ASSIGNMENT_PENDING','WAITING_CUSTOMER'].includes(s)?'w1':s==='CANCELLED'?'bad':'';return `<span class="chip ${color}">${labels[s]||s}</span>`;}
// Render callback requests that need admin follow-up.
function adminCallTable(L){if(!L.length)return `<div class="card empty-state">No callback requests waiting right now.</div>`;return `<div class="card scroll"><table><thead><tr><th>Ticket</th><th>Customer</th><th>Phone</th><th>Category</th><th>Request</th><th>Actions</th></tr></thead><tbody>${L.map(x=>`<tr><td>${x.ticketNo}</td><td>${esc(userName(x.createdBy))}</td><td>${x.contactPhone}</td><td>${x.category}</td><td>${esc(x.title)}</td><td><button class="btn s o" onclick="go('ticket','${x.id}')">Open request</button> <button class="btn s" onclick="startDemoCall('${x.id}')">Start online demo call</button></td></tr>`).join('')}</tbody></table></div>`;}
function adminAssignmentTable(L){
  if(!L.length)return `<div class="card empty-state">No paid requests are waiting for technician assignment.</div>`;
  return `<div class="card scroll"><table><thead><tr><th>Ticket</th><th>Customer</th><th>Service</th><th>Category</th><th>Confirmed amount</th><th></th></tr></thead><tbody>${L.map(x=>`<tr><td>${x.ticketNo}</td><td>${esc(userName(x.createdBy))}</td><td>${esc(t(x.serviceName)||x.category)}</td><td>${x.category}</td><td>${x.quote?.amount?money(x.quote.amount):x.price!=null?money(x.price):'Quote'}</td><td><button class="btn s" onclick="go('ticket','${x.id}')">Choose technician</button></td></tr>`).join('')}</tbody></table></div>`;
}
// ONLINE DEMO CALL: create a local meeting link for admin/customer confirmation calls.
function startDemoCall(id){
  const x=ticketById(id);if(!x||me?.role!=='ADMIN'){toast('Only an admin can start this consultation.');return;}
  if(!x.demoCall){const safeNo=x.ticketNo.replace(/[^a-zA-Z0-9-]/g,'-');const room=`TechSeba-${safeNo}-${makeId().replace(/[^a-zA-Z0-9]/g,'').slice(-8)}`;x.demoCall={room,url:`https://meet.jit.si/${room}`,createdAt:now(),createdBy:me.id};x.history.push({status:x.status,by:me.id,at:now(),note:'Admin created an online video consultation room for the customer.'});save();}
  const win=window.open(x.demoCall.url,'_blank');if(win)win.opener=null;
  render();toast(win?'Online demo call opened. Share the room link with the customer.':'Allow pop-ups to open the video room. The call link is saved on the ticket.');
}
// Copy or display the local demo call link for sharing.
function copyDemoCallLink(id){const x=ticketById(id);if(!x?.demoCall)return;const url=x.demoCall.url;if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>toast('Video-call link copied.')).catch(()=>prompt('Copy this video-call link:',url));}else prompt('Copy this video-call link:',url);}
function adminPaymentTable(L){if(!L.length)return `<div class="card empty-state">No payments waiting for verification.</div>`;return `<div class="card scroll"><table><thead><tr><th>Ticket</th><th>Customer</th><th>Method</th><th>Amount</th><th>Transaction ID</th><th></th></tr></thead><tbody>${L.map(x=>`<tr><td>${x.ticketNo}</td><td>${esc(userName(x.createdBy))}</td><td>${x.payment.method}</td><td>${money(x.payment.amount)}</td><td>${esc(x.payment.transactionId)}</td><td><button class="btn s" onclick="go('ticket','${x.id}')">Review</button></td></tr>`).join('')}</tbody></table></div>`;}
// ADMIN TECHNICIAN DIRECTORY: create accounts and select multiple specialties.
function adminTechnicians(){const ts=db.users.filter(u=>u.role==='TECH');return `<div class="two"><div class="card"><h2>Technician directory</h2>${ts.length?ts.map(u=>`<div class="tech-row"><div><b>${esc(u.name)}</b><small>${u.phone} · ${(u.skills||[]).join(', ')}</small></div><span class="chip ${u.active?'ok':'bad'}">${u.active?'Active':'Disabled'}</span><button class="btn s o" onclick="toggleTech('${u.id}')">${u.active?'Disable':'Enable'}</button></div>`).join(''):'No technicians yet.'}</div><div class="card"><h2>Add technician</h2>${field('techName','Full name')}${field('techPhone','Mobile number','tel')}${passwordField('techPassword','Temporary password','new-password')}<fieldset class="skill-fieldset"><legend>Specialties (select all that apply)</legend><div class="skill-grid"><label><input type="checkbox" name="techSkills" value="HARDWARE"> Hardware</label><label><input type="checkbox" name="techSkills" value="SOFTWARE"> Software</label><label><input type="checkbox" name="techSkills" value="NETWORK"> Network</label><label><input type="checkbox" name="techSkills" value="OS"> Operating system</label></div></fieldset><button class="btn full" onclick="addTechnician()">Create technician account</button><small class="mu">Technician accounts are created by the admin, not public registration.</small></div></div>`;}
function adminReports(){const cats=CATEGORIES.map(c=>[c,t(c.toLowerCase()),tickets().filter(x=>x.category===c).length]);return `<div class="grid report-grid">${cats.map(([c,l,v])=>`<div class="card"><small>${l}</small><b>${v}</b></div>`).join('')}</div><div class="card"><h2>Operational summary</h2><p>Call requests: <b>${tickets().filter(x=>x.status==='CALLBACK_REQUESTED').length}</b></p><p>Payment reviews: <b>${tickets().filter(x=>x.status==='PAYMENT_REVIEW').length}</b></p><p>Manually assigned by admin: <b>${tickets().filter(x=>!!x.assignedTo).length}</b></p><p>Completed: <b>${tickets().filter(x=>['RESOLVED','CLOSED'].includes(x.status)).length}</b></p></div>`;}
function addTechnician(){const name=$('#techName').value.trim(),phone=normPhone($('#techPhone').value),password=$('#techPassword').value,skills=[...document.querySelectorAll('input[name="techSkills"]:checked')].map(o=>o.value);if(!name||!validPhone(phone)||password.length<8||!skills.length){toast('Enter a name, valid mobile, password of at least 8 characters and select one or more specialties.');return;}if(db.users.some(u=>u.role==='TECH'&&normPhone(u.phone)===phone)){toast('This number already has a Technician account.');return;}db.users.push({id:makeId(),name,phone,password,role:'TECH',active:true,skills,createdAt:now()});save();toast('Technician account created.');render();}
// Enable or disable a technician account.
function toggleTech(id){const u=userById(id);u.active=!u.active;save();render();}
// TICKET DETAILS: status timeline, assigned technician, conversation, and available actions.
function ticketPage(){
  const x=ticketById(currentId);
  if(!x)return `<div class="card">Ticket not found.</div>`;
  if(me.role==='CUSTOMER'&&String(x.createdBy)!==String(me.id))return `<div class="card">You cannot view this request.</div>`;
  if(me.role==='TECH'&&String(x.assignedTo)!==String(me.id))return `<div class="card">This request is not assigned to your account.</div>`;

  if(me.role==='CUSTOMER'){
    const tech=x.assignedTo?userName(x.assignedTo):'Unassigned';
    const created=new Date(x.createdAt).toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric',timeZone:'Asia/Dhaka'});
    const storedHistory=x.history?.length?x.history:[{status:x.status,by:'SYSTEM',at:x.createdAt,note:''}];
    const timelineEvents=[
      {status:'TICKET_CREATED',by:'SYSTEM',at:x.createdAt,note:'Your request is safely in our hands.'},
      ...storedHistory.filter((h,index)=>!(index===0&&h.status==='NEW'&&h.at===x.createdAt))
    ];
    const timeline=timelineEvents.map((h,index)=>{
      const timelineLabels={
        TICKET_CREATED:'Ticket created',CALLBACK_REQUESTED:'Pending',NEW:'Pending',
        QUOTE_SENT:'Quote ready',PAYMENT_REVIEW:'Payment under review',
        PAYMENT_VERIFIED:'Payment verified',ASSIGNMENT_PENDING:'Pending assignment',
        ASSIGNED:'Expert assigned',IN_PROGRESS:'In progress',
        WAITING_CUSTOMER:'Your response needed',RESOLVED:'Resolved',
        CLOSED:'Ticket closed',CANCELLED:'Request cancelled'
      };
      const title=timelineLabels[h.status]||customerStatusText(h.status);
      let note=h.note||'We’ll keep you updated every step of the way.';
      if(h.status==='CALLBACK_REQUESTED')note=h.note||'We’ll contact you to understand the issue and confirm the service.';
      if(h.status==='PAYMENT_REVIEW')note=h.note||'Your payment reference is being checked by our team.';
      if(h.status==='PAYMENT_VERIFIED')note=h.note||'Your payment has been verified.';
      if(h.status==='ASSIGNMENT_PENDING')note=h.note||'Our admin is selecting a suitable technician.';
      if(h.status==='ASSIGNED')note=h.note||`${userName(x.assignedTo)} has been assigned to help you.`;
      if(h.status==='RESOLVED')note=h.note||x.resolution||'The technician has marked this request as resolved.';
      const markerGroup=h.status==='TICKET_CREATED'?'resolved':customerStatusGroup(h.status);
      const marker=['RESOLVED','CLOSED','TICKET_CREATED','PAYMENT_VERIFIED','ASSIGNED'].includes(h.status)?'✓':h.status==='IN_PROGRESS'?'↻':'◷';
      return `<div class="customer-timeline-item ${index===timelineEvents.length-1?'latest':''}">
        <span class="customer-timeline-marker ${markerGroup}">${marker}</span>
        <div><b>${esc(title)}</b><small>${dateTime(h.at)}${h.by&&h.by!=='SYSTEM'?' · '+esc(userName(h.by)):''}</small><p>${esc(note)}</p></div>
      </div>`;
    }).join('');
    const resolved=x.status==='RESOLVED';
    const closed=x.status==='CLOSED';
    const resolution=x.resolution?`<div class="customer-resolution"><span class="eyebrow">TECHNICIAN'S RESOLUTION</span><p>${esc(x.resolution)}</p></div>`:'';
    const messages=x.messages?.length?x.messages.map(m=>`<div class="customer-conversation-message ${String(m.by)===String(me.id)?'from-customer':'from-team'}"><small>${esc(userName(m.by))} · ${dateTime(m.at)}</small><p>${esc(m.text)}</p></div>`).join(''):`<p class="customer-no-messages">No updates yet. You can ask a question or add more information below.</p>`;
    return `<div class="customer-ticket-backdrop" role="presentation" onclick="if(event.target===this)go('dashboard')">
      <section class="customer-ticket-modal" role="dialog" aria-modal="true" aria-labelledby="customerTicketTitle">
        <button class="customer-modal-close" onclick="go('dashboard')" aria-label="Close ticket details">×</button>
        <div class="customer-ticket-modal-inner">
          <div class="customer-modal-kicker">${esc(x.ticketNo)} <span>·</span> ${esc(x.category==='OS'?'Operating system':x.category.charAt(0)+x.category.slice(1).toLowerCase())}</div>
          <h1 id="customerTicketTitle">${esc(x.title)}</h1>
          <div class="customer-modal-statusline">${customerStatusTag(x.status)}<span>${esc(x.price!=null?money(x.price):'Price to be confirmed')}</span></div>
          <p class="customer-modal-description">${esc(x.description)}</p>
          <div class="customer-ticket-meta">
            <div><small>Assigned technician</small><b>${esc(tech)}</b></div>
            <div><small>Created</small><b>${created}</b></div>
          </div>
          ${resolution}
          ${x.demoCall?`<div class="customer-demo-call"><div><b>Online support call</b><small>TechSeba has prepared a video room for this request. Join at the agreed time.</small></div><a href="${esc(x.demoCall.url)}" target="_blank" rel="noopener noreferrer">Join video call ↗</a></div>`:''}
          <div class="customer-ticket-timeline">
            <h2>Request timeline</h2>
            <div class="customer-timeline">${timeline}</div>
          </div>
          ${resolved?`<div class="customer-confirm-wrap"><p>Has your issue been fixed? Confirm to close this ticket.</p><button class="customer-confirm-close" onclick="confirmCloseTicket('${x.id}')"><span>✓</span> Confirm &amp; close ticket</button></div>`:''}
          ${closed?`<div class="customer-closed-note"><span>✓</span> You confirmed that this request is complete.</div>`:''}
          <div class="customer-conversation">
            <h2>Conversation &amp; updates</h2>
            <div class="customer-conversation-list">${messages}</div>
            <div class="customer-message-compose"><textarea id="ticketMessage" rows="2" placeholder="Add details or ask a question..." aria-label="Add details or ask a question"></textarea><button onclick="sendTicketMessage('${x.id}')" aria-label="Send message">➤</button></div>
          </div>
        </div>
      </section>
    </div>`;
  }

  let videoCallBlock='';
  if(me.role==='ADMIN'&&x.status==='CALLBACK_REQUESTED')videoCallBlock=`<div class="card"><h2>Online demo call</h2><p class="mu">Start a browser-based video room with the customer to clarify the issue. After the call, confirm the service and send a quote.</p><button class="btn" onclick="startDemoCall('${x.id}')">Start online demo call</button>${x.demoCall?` <button class="btn o" onclick="copyDemoCallLink('${x.id}')">Copy call link</button>`:''}</div>`;
  else if(x.demoCall&&(me.role==='CUSTOMER'||me.role==='TECH'))videoCallBlock=`<div class="card"><h2>Online demo call</h2><p class="mu">TechSeba has prepared a video room for this request. Join at the agreed time.</p><a class="btn" href="${esc(x.demoCall.url)}" target="_blank" rel="noopener noreferrer">Join video call ↗</a></div>`;
  else if(x.demoCall&&me.role==='ADMIN')videoCallBlock=`<div class="card"><h2>Online demo call</h2><a class="btn o" href="${esc(x.demoCall.url)}" target="_blank" rel="noopener noreferrer">Reopen video room ↗</a> <button class="btn s o" onclick="copyDemoCallLink('${x.id}')">Copy call link</button></div>`;
  let callBlock='';if(me.role==='ADMIN'&&x.status==='CALLBACK_REQUESTED')callBlock=`<div class="card"><h2>Record customer call</h2><p class="mu">Call ${x.contactPhone} to clarify the issue. Select the confirmed service and enter the agreed fee.</p><label for="callService">Confirmed service</label><select id="callService">${SERVICES.filter(s=>s.cat===x.category||x.category==='OTHER').map(s=>`<option value="${s.id}">${t(s.name)} — ${s.price==null?'Quote after inspection':money(s.price)}</option>`).join('')}</select>${field('callQuote','Agreed service price (BDT)','number')}<label for="callNote">Call notes</label><textarea id="callNote" rows="3" placeholder="Describe what the customer confirmed..."></textarea><div class="form-actions"><button class="btn" onclick="sendQuote('${x.id}')">Customer confirmed — send quote</button><button class="btn o" onclick="recordCallNoAnswer('${x.id}')">No answer / try later</button><button class="btn o" onclick="declineCall('${x.id}')">Customer declined</button></div></div>`;
  let quoteBlock='';if(me.role==='CUSTOMER'&&x.status==='QUOTE_SENT')quoteBlock=`<div class="card quote-panel"><h2>TechSeba has confirmed your service</h2><p>Service: <b>${esc(t(x.serviceName)||x.category)}</b></p><p>Agreed amount: <b class="price-amount">${money(x.quote?.amount)}</b></p><p class="mu">Call note: ${esc(x.quote?.note||'Please review the service and price.')}</p><label for="quotePaymentMethod">Pay using</label><select id="quotePaymentMethod"><option value="BKASH">bKash</option><option value="NAGAD">Nagad</option></select>${field('quoteTrx','Transaction ID')}<div class="notice">Merchant number: <b>${MERCHANT_PLACEHOLDER}</b>. Configure before live launch. Never share PIN or OTP.</div><button class="btn full" onclick="payApprovedQuote('${x.id}')">Approve quote & submit payment reference</button></div>`;
  let payBlock='';if(me.role==='ADMIN'&&x.status==='PAYMENT_REVIEW'&&x.payment)payBlock=`<div class="card"><h2>Verify payment reference</h2><p>Method: <b>${x.payment.method}</b> · Amount: <b>${money(x.payment.amount)}</b> · TrxID: <b>${esc(x.payment.transactionId)}</b></p><p class="mu">Confirm the transaction in the official merchant account before approving it.</p><button class="btn" onclick="verifyPayment('${x.id}')">Verify payment — send to assignment queue</button><button class="btn o" onclick="rejectPayment('${x.id}')">Reject reference</button></div>`;
  let customerPayStatus='';if(me.role==='CUSTOMER'&&x.payment)customerPayStatus=`<div class="notice ${x.payment.status==='VERIFIED'?'success':''}">Payment: <b>${x.payment.status==='VERIFIED'?'Verified':x.payment.status==='REJECTED'?'Rejected — submit a new reference':'Under review'}</b>. ${x.payment.status==='VERIFIED'?'Technician assignment is being processed.':'The team will verify your transaction reference.'}</div>`;
  let adminAssignBlock='';if(me.role==='ADMIN'&&x.status==='ASSIGNMENT_PENDING')adminAssignBlock=`<div class="card"><h2>Assign technician manually</h2><label for="manualTech">Available technician</label><select id="manualTech">${db.users.filter(u=>u.role==='TECH'&&u.active!==false).map(u=>`<option value="${u.id}">${esc(u.name)} — ${(u.skills||[]).join(', ')}</option>`).join('')}</select><button class="btn" onclick="manualAssign('${x.id}')">Assign technician</button></div>`;
  let techActions='';if(me.role==='TECH'&&!CLOSED.includes(x.status))techActions=`<div class="card"><h2>Update job</h2><label for="techStatus">Status</label><select id="techStatus"><option value="IN_PROGRESS">In progress</option><option value="WAITING_CUSTOMER">Waiting for customer</option><option value="RESOLVED">Resolved</option></select><label for="resolution">Resolution note</label><textarea id="resolution" rows="3"></textarea><button class="btn" onclick="updateJob('${x.id}')">Save update</button></div>`;
  let customerMessage='';if(me.role==='CUSTOMER'){customerMessage=x.status==='CALLBACK_REQUESTED'?`<div class="notice">${t('callbackIntro')} ${t('callbackPending')} ${t('oneHour')}</div>`:x.status==='QUOTE_SENT'?`<div class="notice success">Your call has been completed. Review the quote and pay to continue.</div>`:x.status==='PAYMENT_REVIEW'?`<div class="notice">${t('paymentPending')} ${t('paidNote')}</div>`:x.status==='ASSIGNMENT_PENDING'?`<div class="notice success">Payment verified. Our admin is selecting your technician. ${t('oneHour')}</div>`:x.assignedTo?`<div class="notice success">${t('assignedTo')}: <b>${esc(userName(x.assignedTo))}</b>. ${t('oneHour')}</div>`:'';}
  const handover=x.handover&&x.handover!=='NOT_REQUIRED'?`<div class="card"><h2>Device collection / return</h2><p>Handover: <b>${x.handover==='PICKUP'?'TechSeba pickup from customer address':'Customer sends / drops off at TechSeba'}</b></p><p>Return: <b>${x.returnMethod==='DELIVERY'?'Deliver to customer address':'Customer collects from TechSeba'}</b></p><p>Area: ${esc(x.area||'—')}<br>Address: ${esc(x.address||'—')}</p><small class="mu">Pickup / delivery fee is confirmed separately for the service area.</small></div>`:'';
  return `<div class="ticket-detail-head"><button class="btn s o" onclick="go('dashboard')">← Back</button><span>${statusChip(x.status)}</span></div><div class="card"><div class="ticket-headline"><span class="eyebrow">SERVICE REQUEST</span><h1>${x.ticketNo}</h1><h2>${esc(x.title)}</h2><p>${esc(x.description)}</p><div class="detail-meta"><span>Category: <b>${x.category}</b></span><span>Device: <b>${x.device}</b></span><span>Created: <b>${dateTime(x.createdAt)}</b></span></div><p>Selected service: <b>${esc(t(x.serviceName)||'To be confirmed by call')}</b> · Indicative price: <b>${x.price==null?'Quote after diagnosis':money(x.price)}</b></p><p>Technician: <b>${x.assignedTo?esc(userName(x.assignedTo)):t('unassigned')}</b></p></div></div>${customerMessage}${customerPayStatus}${videoCallBlock}${quoteBlock}${payBlock}${callBlock}${handover}${adminAssignBlock}${techActions}<div class="card"><h2>Request timeline</h2>${x.history.map(h=>`<div class="timeline-item"><span class="timeline-dot"></span><div><b>${statusChip(h.status)}</b><small>${dateTime(h.at)} · ${esc(userName(h.by))}</small>${h.note?`<p>${esc(h.note)}</p>`:''}</div></div>`).join('')}</div><div class="card"><h2>Messages</h2>${x.messages.length?x.messages.map(m=>`<div class="message"><small>${esc(userName(m.by))} · ${dateTime(m.at)}</small><p>${esc(m.text)}</p></div>`).join(''):'<p class="mu">No messages yet.</p>'}<div class="message-compose"><textarea id="ticketMessage" rows="2" placeholder="Write a message..."></textarea><button class="btn s" onclick="sendTicketMessage('${x.id}')">Send</button></div></div>`;
}

// Let the customer confirm completion and close a resolved ticket.
function confirmCloseTicket(id){
  const x=ticketById(id);
  if(!x||me?.role!=='CUSTOMER'||String(x.createdBy)!==String(me.id)||x.status!=='RESOLVED'){
    toast('Only the customer can close a resolved request.');
    return;
  }
  addHistory(x,'CLOSED','Customer confirmed that the issue has been resolved and closed the ticket.');
  x.closedAt=now();
  save();
  toast('Thank you. Your ticket has been closed.');
  render();
}

// Save the agreed service and quote after the admin confirmation call.
function sendQuote(id){const x=ticketById(id),service=SERVICE_PRICE($('#callService').value),amount=Number($('#callQuote').value)||service?.price,note=$('#callNote').value.trim();if(!amount||amount<=0){toast('Enter the agreed service amount.');return;}x.serviceId=service?.id||'';x.serviceName=service?.name||'';if(service?.cat)x.category=service.cat;x.price=amount;x.quote={amount,note,at:now(),by:me.id};x.callback.status='CONFIRMED';x.callback.attempts+=1;addHistory(x,'QUOTE_SENT','Call completed. Service and quote sent to customer.');save();toast('Quote sent to customer.');render();}
function recordCallNoAnswer(id){const x=ticketById(id);x.callback.attempts+=1;x.callback.status='NO_ANSWER';x.callback.note=$('#callNote')?.value||'';x.history.push({status:x.status,by:me.id,at:now(),note:'Call attempt recorded: no answer / try later.'});save();toast('Call attempt recorded.');render();}
function declineCall(id){const x=ticketById(id);x.callback.status='DECLINED';addHistory(x,'CANCELLED','Customer declined the service during the confirmation call.');save();toast('Request marked as declined.');render();}
// Save the customer payment reference after quote approval.
function payApprovedQuote(id){const x=ticketById(id),trx=$('#quoteTrx').value.trim(),method=$('#quotePaymentMethod').value;if(!trx){toast('Enter the transaction ID.');return;}x.payment={method,transactionId:trx,amount:x.quote.amount,status:'UNDER_REVIEW',submittedAt:now()};addHistory(x,'PAYMENT_REVIEW','Customer approved the quote and submitted a payment reference.');save();toast('Payment reference submitted for verification.');render();}
function verifyPayment(id){const x=ticketById(id);if(!x.payment)return;x.payment.status='VERIFIED';x.payment.verifiedAt=now();x.status='ASSIGNMENT_PENDING';x.assignedTo=null;x.history.push({status:'PAYMENT_VERIFIED',by:me.id,at:now(),note:'Payment reference verified by admin. Waiting for manual technician selection.'});x.history.push({status:'ASSIGNMENT_PENDING',by:me.id,at:now(),note:'Admin must select a technician. Assignment target: within 1 hour.'});save();toast('Payment verified. Please choose a technician from the admin panel.');render();}
function rejectPayment(id){const x=ticketById(id);if(x.payment)x.payment.status='REJECTED';addHistory(x,'PAYMENT_REVIEW','Payment reference could not be verified. Customer must submit a valid reference.');save();render();}
// Save the technician progress status and resolution note.
function updateJob(id){const x=ticketById(id),status=$('#techStatus').value,note=$('#resolution').value.trim();if(status==='RESOLVED'&&!note){toast('Add a resolution note before resolving the request.');return;}if(status==='RESOLVED')x.resolution=note;addHistory(x,status,note);save();render();}
function sendTicketMessage(id){const text=$('#ticketMessage').value.trim();if(!text)return;const x=ticketById(id);x.messages.push({by:me.id,at:now(),text});save();render();}
function addHistory(x,status,note=''){x.status=status;x.history.push({status,by:me.id,at:now(),note});}
// MANUAL ASSIGNMENT: admin chooses an active technician; no automatic assignment occurs.
function manualAssign(id){const x=ticketById(id),tech=userById($('#manualTech').value);if(!tech||tech.role!=='TECH'||!tech.active){toast('Choose an active technician.');return;}x.assignedTo=tech.id;x.assignedAt=now();addHistory(x,'ASSIGNED',`Manually assigned to ${tech.name} by admin.`);save();toast('Technician assigned.');render();}
// STARTUP: load the local demo data and render the initial home page.
function init(){load();render();}
init();
