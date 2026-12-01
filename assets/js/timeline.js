var user = "";

$(function () {
  $(".timeline-menu-btn[data-target]").on("click", function () {
    var $btn = $(this);
    $btn.toggleClass("active");
    var target = $btn.data("target");
    $("body").toggleClass("hide-" + target, !$btn.hasClass("active"));
    updateYearLabelsVisibility();
  });

  // sempre inicia no tema claro (não herda do SO)
  $("body").removeClass("theme-dark");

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

  var specialtiesHtml = "<br/><br/><h4>" + (user.includes("en") ? "Specialties" : "Especialidades") + "</h4>";
  data.skills
    .map((e)=>e.toLowerCase().trim())
    .filter((e)=>e.startsWith("*"))
    .forEach((element) => {
      specialtiesHtml +=
        "<span class='skill badge bg-secondary text-white'>" +
        element.replace("*","") +
        "</span>";
    });

  var contactInfo =
    "<br/><br/>" +
    //"<b>Contato</b>" +
    "<div class='contactInfo'>" +
    //"<a href='mailto:" + data.email + mail + "' target='_blank'><img src='assets/img/email.png' /> " + data.email + "</a>" +
    "<img src='assets/img/email.png' /> <a href='mailto:" + data.email + mail + "' target='_blank'>" + data.email + "</a><br/>" +
    //"<a href='http://" + data.website + "' target='_blank'><img src='assets/img/worldwide.png' /> " + data.website +"</a>" +
    // "<a href='http://" + data.website + "' target='_blank'>website</a> | " +
    // ( data.linkedin != undefined ? "<a href='http://" + data.linkedin + "' target='_blank'><img src='assets/img/linkedin.png' /> " + data.linkedin +"</a>" : "" ) +
    ( data.linkedin != undefined ? "<br/><a href='http://" + data.linkedin + "' target='_blank'><img src='assets/img/linkedin.png' /> linkedin</a>" : "" ) +
    // "<a href='../curriculo/?" + user + "' target='_blank'><img src='assets/img/file.png' /> curriculo</a>" +
    "<br/><br/><a href='curriculo/classico/' target='_blank'><img src='assets/img/file.png' /> " + (user.includes("en") ? "resume" : "curriculo") + "</a>" +
    " &nbsp; <a href='curriculo/classico/antoniodesouza.classico.pdf' target='_blank'>PDF</a>" +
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


function CardExperience(obj, direction){

  var div =
    "<img style='width: 20px;'  src='assets/img/"+ 
    obj.type +".png'/>&nbsp;&nbsp;<b>" + 
    obj.title.split(",")[0] + "</b><br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i>" + 
    obj.employer +
    "</i><br/><div style='padding-bottom: 10px'></div>";

    var tags = "";

    var skillsItem = obj
    .skills
    .split(",")
    .map((e)=> e.toLowerCase().trim())
    .sort();

    $(skillsItem).each(function (index2, obj2) {
      tags +=
        "<span class='skill badge bg-secondary text-white'>" + obj2 + "</span>";
    });

    tags = "<div class='card-tags'>" + tags + "</div>";

    var description = obj.description ? "<div class='card-description'>" + obj.description + "</div>" : "";

    var item = htmlItem.replace('class="timeline-item"', 'class="timeline-item type-experience"');
      item = item.replace(/<!--body-->/, div + description + tags);
      item = item.replace(/<!--time-->/, obj.dateLabel);
      direction = !direction;

    $(".timeline").append(item);

}

function CardDegree(obj, direction){

  var div =
    "<img style='width: 20px;'  src='assets/img/"+
    obj.type +".png'/><b>&nbsp;&nbsp;" +
    obj.title.split(",")[0] + "</b><br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i>" +
    obj.institution +
    "</i><br/><div style='padding-bottom: 10px'></div>";

    var description = obj.description ? "<div class='card-description'>" + obj.description + "</div>" : "";

    var tags = "";
    if(obj.skills){
      obj.skills.split(",").map((e)=> e.toLowerCase().trim()).sort().forEach(function (s) {
        tags += "<span class='skill badge bg-secondary text-white'>" + s + "</span>";
      });
      tags = "<div class='card-tags'>" + tags + "</div>";
    }

    var item = htmlItem.replace('class="timeline-item"', 'class="timeline-item type-degree"');
          item = item.replace(/<!--body-->/, div + description + tags);
          item = item.replace(/<!--time-->/, obj.dateLabel);
          direction = !direction;


    $(".timeline").append(item);

}


var _items = [];
var _itemsGroup = [];
