var user = "";

$(function () {
  $(".timeline-menu-btn[data-target]").on("click", function () {
    var $btn = $(this);
    $btn.toggleClass("active");
    var target = $btn.data("target");
    $("body").toggleClass("hide-" + target, !$btn.hasClass("active"));
    updateYearLabelsVisibility();
  });

  // inicia no tema do SO; o botão permite alternar
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  $("body").toggleClass("theme-dark", prefersDark);

  $("#themeToggleBtn").on("click", function () {
    $("body").toggleClass("theme-dark");
  });
});

function updateYearLabelsVisibility() {
  var hideExperience = $("body").hasClass("hide-experience");
  var hideDegree = $("body").hasClass("hide-degree");
  var $currentLabel = null;
  var hasVisible = false;

  function flush() {
    if ($currentLabel) {
      $currentLabel.toggle(hasVisible || $currentLabel.hasClass("timeline-label-marker"));
    }
  }

  $(".timeline").children().each(function () {
    var $el = $(this);
    if ($el.hasClass("timeline-label-year")) {
      flush();
      $currentLabel = $el;
      hasVisible = false;
    } else if ($el.hasClass("timeline-item") && $currentLabel) {
      var isHidden =
        ($el.hasClass("type-experience") && hideExperience) ||
        ($el.hasClass("type-degree") && hideDegree);
      if (!isHidden) {
        hasVisible = true;
      }
    }
  });
  flush();
}

function start() {
  user = window.location.search.replace("?", "");
  if (user == "" || user == undefined) {
    user = "antoniodesouza";
  }
  //var url = window.location.origin + "/data/" + user + ".json";

  UUIDv4 = function b(a){return a?(a^Math.random()*16>>a/4).toString(16):([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g,b)}

  var url = "data/" + user + ".json?" + UUIDv4();

  loadJson(url, function (data) {

    var label = htmlLabel.replace(/<!--label-->/, "@" + user);
      label = label.replace(/bg-secondary/, "bg-primary");
      $(".timeline").append(label);



    personalinfo(data);
    //experience(data.experience);
  });
}

function loadJson(url, action) {
  var xhr = new XMLHttpRequest();

  xhr.open("GET", url);
  xhr.onreadystatechange = function (e) {
    if (xhr.readyState === 4 && xhr.status === 200) {
      action(JSON.parse(xhr.response));
    } else {
      //console.log(xhr.readyState, xhr.status, "Error on load " + url);
    }
  };
  xhr.send();
}

var htmlTitle =
  "" +
  '<div class="widget-header d-flex align-items-center">' +
  '<div class="user-image"><img class="rounded-circle" src="<!--avatar-->" alt="..."></div>' +
  '<div class="d-flex flex-column mr-auto"><div class="title">' +
  '<span class="username text-primary"><!--name--></span> <br /><!--subtitle-->' +
  "</div></div></div>";

var htmlItem =
  "" +
  '<div class="timeline-item">' +
  '<div class="timeline-point timeline-point"></div>' +
  '<div class="timeline-event">' +
  '<div class="widget has-shadow"><!--title-->' +
  '<div class="widget-body"><!--body-->' +
  "</div></div>" +
  '<div class="time-left"><!--time--></div>' +
  "</div></div>";

var htmlLabel =
  '<span class="timeline-label"><span class="label bg-secondary"><!--label--></span></span>';

var badgeLinedin =
  '<div class="LI-profile-badge" data-version="v1" data-size="medium" ' +
  'data-locale="en_US" data-type="horizontal" data-theme="light" ' +
  'data-vanity="antoniodesouza"><a class="LI-simple-link" ' +
  'href="https://[URL]?trk=profile-badge">[NAME]</a></div>';

function toDate(dt) {


  try{

    var date = dt
    .toLowerCase()
    .replace("jan", "01")
    .replace("fev", "02")
    .replace("mar", "03")
    .replace("abr", "04")
    .replace("mai", "05")
    .replace("jun", "06")
    .replace("jul", "07")
    .replace("ago", "08")
    .replace("set", "09")
    .replace("out", "10")
    .replace("nov", "11")
    .replace("dez", "12")
    .split("/");

    var _dt = new Date(Date.UTC(date[1], date[0]));
    
    return isNaN(_dt) ? new Date(Date.now()) : _dt ;
  } catch(e){
    return new Date(Date.now());
  }

}

function personalinfo(data) {
  var label = htmlLabel.replace(/<!--label-->/, "Inicio");
  //$(".timeline").append(label);

  var title = htmlTitle;
  title = title.replace(/<!--name-->/, data.name);
  title = title.replace(/<!--subtitle-->/, data.title);
  title = title.replace(/<!--avatar-->/, data.avatar);

  var mail = "?subject=Contato Profissional&body=";

  var specialties = data.skills
    .map((e)=>e.toLowerCase().trim())
    .filter((e)=>e.startsWith("*"))
    .map((e)=>e.slice(1));
  var specialtiesHtml = specialties.length
    ? "<div class='card-specialties'>" + renderSkillBadges(specialties) + "</div>"
    : "";

  var github = (data.social || []).find((s)=>s.name === "github");

  var en = user.includes("en");
  var contactInfo =
    "<div class='contactInfo'>" +
    contactLink("mailto:" + data.email + mail, "E-mail", "<img src='assets/img/email.png' alt=''/>") +
    ( data.linkedin != undefined ? contactLink("https://" + data.linkedin, "LinkedIn", "<img src='assets/img/linkedin.png' alt=''/>") : "" ) +
    ( github ? contactLink("https://" + github.value, "GitHub", contactIcon(GITHUB_ICON)) : "" ) +
    contactLink("curriculo/compacto/antoniodesouza.pdf", en ? "Download resume (PDF)" : "Baixar currículo (PDF)", contactIcon(DOWNLOAD_ICON) + "<span>" + (en ? "resume" : "currículo") + "</span>") +
    "</div>";

    //contactInfo = "<span class='skill badge bg-secondary text-white'>teste</span>";


  var description = "<div class='card-description'>" + data.description + "</div>";

  var item = htmlItem;
  item = item.replace(/<!--body-->/, description + specialtiesHtml + contactInfo);
  item = item.replace(/<!--title-->/, title);
  $(".timeline").append(item);

  var item2 = htmlItem;
  item2 = item2.replace(/<!--body-->/, contactInfo);
  //$(".timeline").append(item2);

  skills(data);
}

function skills(data) {
  data.experience.forEach((e)=> e.type = "experience");
  data.degree.forEach((e)=> e.type = "degree");

  _items = [...data.experience, ...data.degree];
  _items.forEach(function(e){
    e.dateLabel = e.start + " - " + e.end;
    e.isOngoing = e.end === "Atual";
    e.start = toDate(e.start);
    e.end = toDate(e.end);
  });
  _items = _items.sort((a,b)=>b.start-a.start);

  var ongoing = _items.find((e)=>e.isOngoing);
  var earliest = _items[_items.length - 1];
  var groupYear = (e)=>{
    var y = e.end.getFullYear();
    if(ongoing && !e.isOngoing && y > ongoing.start.getFullYear()){
      return ongoing.end.getFullYear();
    }
    return y;
  };

  _itemsGroup = _items.map(groupYear);
  _itemsGroup = [...new Set(_itemsGroup)]
  .sort(function(a,b){return b-a})
  .map((e)=>{
    return {
      year: e,
      items: _items
        .filter((i)=>groupYear(i) == e)
        .sort((a,b)=>(b.isOngoing - a.isOngoing) || (b.end - a.end))
    } ;
  });

  var startYear = earliest.start.getFullYear();
  if(_itemsGroup[_itemsGroup.length - 1].year !== startYear){
    _itemsGroup.push({ year: startYear, items: [] });
  }

  experience(data);
}

function experience(data) {
  var startYear = 0;
  var lastYear = "";
  var direction = true;

  // var label = htmlLabel.replace(/<!--label-->/, "Experiência");
  //     label = label.replace(/bg-secondary/, "bg-primary");
  //     $(".timeline").append(label);

  _itemsGroup.forEach((e)=>{

    var label = htmlLabel.replace(/<!--label-->/, e.year);
      var labelClass = "timeline-label timeline-label-year" + (e.items.length === 0 ? " timeline-label-marker" : "");
      label = label.replace('class="timeline-label"', 'class="' + labelClass + '"');
      $(".timeline").append(label);
      e.items.forEach((obj)=>{

        if(obj.type === "experience"){
          CardExperience(obj, direction);
        } else if(obj.type === "degree"){
          CardDegree(obj, direction);
        }


      });
  });

  updateYearLabelsVisibility();
}


var GITHUB_ICON = "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
var DOWNLOAD_ICON = "M11 3h2v9.17l3.59-3.58L18 10l-6 6-6-6 1.41-1.41L11 12.17V3zM4 19h16v2H4v-2z";
var APPLE_ICON = "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
var ANDROID_ICON = "M18.4395 5.5586c-.675 1.1664-1.352 2.3318-2.0274 3.498-.0366-.0155-.0742-.0286-.1113-.043-1.8249-.6957-3.484-.8-4.42-.787-1.8551.0185-3.3544.4643-4.2597.8203-.084-.1494-1.7526-3.021-2.0215-3.4864a1.1451 1.1451 0 0 0-.1406-.1914c-.3312-.364-.9054-.4859-1.379-.203-.475.282-.7136.9361-.3886 1.5019 1.9466 3.3696-.0966-.2158 1.9473 3.3593.0172.031-.4946.2642-1.3926 1.0177C2.8987 12.176.452 14.772 0 18.9902h24c-.119-1.1108-.3686-2.099-.7461-3.0683-.7438-1.9118-1.8435-3.2928-2.7402-4.1836a12.1048 12.1048 0 0 0-2.1309-1.6875c.6594-1.122 1.312-2.2559 1.9649-3.3848.2077-.3615.1886-.7956-.0079-1.1191a1.1001 1.1001 0 0 0-.8515-.5332c-.5225-.0536-.9392.3128-1.0488.5449zm-.0391 8.461c.3944.5926.324 1.3306-.1563 1.6503-.4799.3197-1.188.0985-1.582-.4941-.3944-.5927-.324-1.3307.1563-1.6504.4727-.315 1.1812-.1086 1.582.4941zM7.207 13.5273c.4803.3197.5506 1.0577.1563 1.6504-.394.5926-1.1038.8138-1.584.4941-.48-.3197-.5503-1.0577-.1563-1.6504.4008-.6021 1.1087-.8106 1.584-.4941z";

function contactIcon(path){
  return "<svg class='contact-icon' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='" + path + "'/></svg>";
}

function contactLink(href, label, icon){
  return "<a href='" + href + "' target='_blank' rel='noopener noreferrer' title='" + label + "' aria-label='" + label + "'>" + icon + "</a>";
}

// ordem dos grupos; o que não estiver listado cai em Others, no fim
var skillCategories = [
  // IA
  ["ciência de dados", "claude api", "gemini api", "ia generativa", "inteligência artificial", "langchain", "langgraph", "machine learning", "mcp", "openai api", "opencv", "rag"],
  // Cloud
  ["api gateway", "aws", "aws codepipeline", "azure", "azure pipelines", "cloud architecture", "cloudwatch", "ecs", "firebase", "gcp", "lambda", "multi-cloud", "s3", "serverless"],
  // Backend
  [".net", ".net core", "asp 3.0", "asp classico", "c#", "entity framework", "go", "hibernate", "java", "microsserviços", "node.js", "php", "python", "rabbitmq", "spring boot", "web api", "webapi"],
  // Frontend
  ["android", "angular", "blackberry", "cordova", "dart", "electron", "flutter", "ios", "javascript", "jetpack compose", "kotlin", "mvvm", "objective-c", "phonegap", "pwa", "react", "react native", "swift", "typescript"],
  // DB
  ["banco de dados", "bigquery", "dynamodb", "firestore", "mongodb", "mysql", "oracle", "pgvector", "postgresql", "rds", "redis", "sql", "sql server"]
];
var skillOrder = new Map(skillCategories.flatMap((skills, index) => skills.map((skill) => [skill, index])));

function renderSkillBadges(skills) {
  var other = skillCategories.length;
  return skills
    .map((skill) => skill.trim().toLowerCase())
    .filter(Boolean)
    .sort()
    .sort((a, b) => (skillOrder.get(a) ?? other) - (skillOrder.get(b) ?? other))
    .map(function (tag) {
      var text = $("<span>").text(tag).html();
      return "<span class='skill badge bg-secondary text-white'>" + text + "</span>";
    })
    .join("");
}

function CardExperience(obj, direction){

  var div =
    "<img style='width: 20px;'  src='assets/img/"+ 
    obj.type +".png'/>&nbsp;&nbsp;<b>" + 
    obj.title.split(",")[0] + "</b><br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i>" + 
    obj.employer +
    "</i><br/><div style='padding-bottom: 10px'></div>";

    var tags = renderSkillBadges((obj.skills || "").split(","));

    var appsHtml = "";
    (obj.apps || []).forEach(function (app) {
      var links = [];
      if (app.ios) {
        links.push("<a class='store-link' href='" + app.ios + "' target='_blank' rel='noopener noreferrer' title='App Store' aria-label='" + app.name + " na App Store'>" + contactIcon(APPLE_ICON) + "</a>");
      }
      if (app.android) {
        links.push("<a class='store-link' href='" + app.android + "' target='_blank' rel='noopener noreferrer' title='Google Play' aria-label='" + app.name + " no Google Play'>" + contactIcon(ANDROID_ICON) + "</a>");
      }
      appsHtml += "<div class='card-app'><div class='card-app-name'>" + app.name + "</div><div class='card-app-links'>" + links.join("<span class='store-separator' aria-hidden='true'>|</span>") + "</div></div>";
    });

    tags = "<div class='card-tags'>" + tags + "</div>" + (appsHtml ? "<div class='card-apps'>" + appsHtml + "</div>" : "");

    var description = obj.description ? "<div class='card-description'>" + descHtml(obj.description) + "</div>" : "";

    var item = htmlItem.replace('class="timeline-item"', 'class="timeline-item type-experience"');
      item = item.replace(/<!--body-->/, div + description + tags);
      item = item.replace(/<!--time-->/, obj.dateLabel);
      direction = !direction;

    $(".timeline").append(item);

}

function descHtml(d){
  if (Array.isArray(d)) {
    return "<ul class='desc-list'>" + d.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
  }
  return d;
}

function CardDegree(obj, direction){

  var div =
    "<img style='width: 20px;'  src='assets/img/"+
    obj.type +".png'/><b>&nbsp;&nbsp;" +
    obj.title.split(",")[0] + "</b><br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i>" +
    obj.institution +
    "</i><br/><div style='padding-bottom: 10px'></div>";

    var description = obj.description ? "<div class='card-description'>" + descHtml(obj.description) + "</div>" : "";

    var tags = obj.skills ? "<div class='card-tags'>" + renderSkillBadges(obj.skills.split(",")) + "</div>" : "";

    var item = htmlItem.replace('class="timeline-item"', 'class="timeline-item type-degree"');
          item = item.replace(/<!--body-->/, div + description + tags);
          item = item.replace(/<!--time-->/, obj.dateLabel);
          direction = !direction;


    $(".timeline").append(item);

}


var _items = [];
var _itemsGroup = [];
