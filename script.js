/* Placeholder artwork. To use a real image, set img:"file.jpg" on any item. */
const art = (t,h) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="640" height="400" fill="hsl(${h},55%,24%)"/><circle cx="520" cy="80" r="190" fill="hsl(${h},65%,36%)"/><text x="32" y="90" fill="#fff" font-family="Arial" font-weight="bold" font-size="40">${t}</text></svg>`);

/* title, short description, tools, details, link */
const P = (title,desc,tags,result,link="") => ({title,desc,tags,result,link});

const DATA = [
 {id:"projects",name:"Projects",items:[
  P("AWS static hosting","Portfolio site on S3 and CloudFront with automated deploys.","AWS S3, CloudFront, IAM, GitHub Actions","Automated deployment using GitHub Actions with OIDC role-based AWS access.","https://github.com/NileshJayasankar"),
  P("MSEC voice chatbot","A voice chatbot for MSEC with animated visual responses.","HTML, CSS, JavaScript, Flask, gTTS, CSV Q&A dataset","Real-time voice interaction with language detection, animated GIFs and conversational answers from a CSV dataset."),
  P("Angular CRUD app","A single-page app with CRUD, routing and Reactive Forms.","HTML, CSS, Angular, DevExtreme Data Grid, Swagger REST APIs","Integrated data actions through REST APIs with HttpClient, and built a responsive grid with sorting, filtering and pagination.")]},
 {id:"skills",name:"Top 10 Skills",rank:true,items:[
  ["React.js","Responsive, interactive interfaces"],["Next.js","Full-stack web features"],["AWS","IAM, S3, EC2, CloudFront, VPC, CloudWatch"],["Java","Programming language"],["Docker","Containers"],["GitHub Actions","CI/CD pipelines"],["Google Cloud","Cloud Run, Compute Engine, Cloud SQL"],["Linux","Ubuntu and Bash"],["PostgreSQL","Also MySQL and Supabase"],["Terraform","Infrastructure as code"]
 ].map(([t,d])=>P(t,d,t,d))},
 {id:"experience",name:"Experience",items:[
  P("Software Developer","Sozey India Private Limited, Chennai. August 2026 to present.","Next.js, React.js","Built responsive interfaces and web app features, and connected frontend components with backend functionality.")]},
 {id:"education",name:"Education",items:[
  P("B.Tech IT","Meenakshi Sundararajan Engineering College, Chennai (2021 to 2025).","Information Technology","CGPA 7.6")]},
 {id:"tools",name:"Tools and Process",items:[
  P("Cloud","AWS and Google Cloud Platform.","IAM, S3, EC2, CloudFront, VPC, CloudWatch, Cloud Run, Cloud SQL","Hosting, compute, storage and monitoring."),
  P("DevOps","Containers and automated delivery.","Docker, GitHub Actions, Terraform, Linux","CI/CD pipelines and infrastructure tools."),
  P("Databases","Relational databases and Supabase.","PostgreSQL, MySQL, Supabase","Data storage for applications."),
  P("Networking","Core networking concepts.","TCP/IP, DNS, DHCP, HTTP/HTTPS, VPC, subnets","Includes load balancing.")]}
];

const $ = s => document.querySelector(s);
const all = [];
const card = (x,i) => {
  const id = all.push(x)-1;
  x.src = x.img || art(x.title,(i*47)%360);
  return `<button class="card" data-i="${id}" aria-label="View ${x.title}">
    <img src="${x.src}" alt="${x.title} cover" loading="lazy">
    <span class="info"><b>${x.title}</b>
      <span class="more"><i>${x.tags}</i><i>${x.desc}</i><em>View details</em></span>
    </span></button>`;
};

$("#rows").innerHTML = DATA.map(r=>`<section id="${r.id}"><h2>${r.name}</h2><div class="wrap">
  <button class="arrow l" aria-label="Scroll left">‹</button>
  <div class="row">${r.items.map((x,i)=> r.rank
    ? `<div class="rank"><span class="num" aria-hidden="true">${i+1}</span>${card(x,i)}</div>`
    : card(x,i)).join("")}</div>
  <button class="arrow r" aria-label="Scroll right">›</button></div></section>`).join("");

/* Modal */
const modal = $("#modal");
function openCard(x){
  modal.innerHTML = `<button class="x" aria-label="Close">✕</button><img src="${x.src}" alt="${x.title} cover">
  <div class="body"><h2 id="mt" style="padding:0">${x.title}</h2><p>${x.desc}</p>
  <p><b>Tools:</b> ${x.tags}</p><p><b>Details:</b> ${x.result}</p>
  ${x.link?`<p><a class="btn" href="${x.link}" target="_blank" rel="noopener">Open link</a></p>`:""}</div>`;
  modal.showModal();
}

document.addEventListener("click",e=>{
  const c=e.target.closest(".card"), a=e.target.closest(".arrow");
  if(c) openCard(all[c.dataset.i]);
  if(a){ const r=a.parentNode.querySelector(".row"); r.scrollBy({left:(a.classList.contains("l")?-.8:.8)*r.clientWidth,behavior:"smooth"}); }
  if(e.target===modal || e.target.closest(".x")) modal.close();
});

/* Profiles: page behind is inert until one is chosen */
const PITCH = {
  Recruiter:"Hiring? I’m a software developer working with React and Next.js,<br>with cloud and DevOps skills across AWS and GCP.",
  Client:"Need a web app? I build responsive interfaces and features,<br>and can set up automated deployment for them.",
  Collaborator:"Got an idea? Let’s build it with React, Next.js<br>and a clean CI/CD pipeline."
};
const behind = document.querySelectorAll("nav,main,footer");
behind.forEach(el=>el.inert=true);
document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{
  $("#pitch").innerHTML=PITCH[b.dataset.p];
  behind.forEach(el=>el.inert=false);
  $("#profiles").classList.add("done");
});
addEventListener("scroll",()=>$("nav").classList.toggle("solid",scrollY>40),{passive:true});
