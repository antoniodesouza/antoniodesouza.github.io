var user;

        function loadJson(url, action) {
            var xhr = new XMLHttpRequest();

            xhr.open("GET", url);
            xhr.onreadystatechange = function (e) {
                if (xhr.readyState === 4 && xhr.status === 200) {
                    action(JSON.parse(xhr.response));
                } else {
                    //console.log(xhr.readyState, xhr.status, "Error on load " + url)
                }
            };
            xhr.send();
        }

        function start() {
            setupMenu();

            user = window.location.search.replace("?", "");
            if (user == "" || user == undefined) {
                user = "antoniodesouza";
            }

            //var url = window.location.origin + "/data/" + user + ".json";
            var url = "../data/" + user + ".json"

            loadJson(url, function (data) {
                setPersonalInfo(data, user);
                setDegree(data.degree);
                setCourses(data.courses);
                setExperiences(data.experience);
                setTitles();
            });

        }

        function setPersonalInfo(data, user) {
            var specialties = data.skills
                .filter(skill => skill.startsWith("*"))
                .map(skill => skill.replace("*", ""))
                .join(", ");

            var html = "<div class='table'>"
                + "<div class='profile-left'>"
                + "<div class='profile-name'>" + data.name + "</div>"
                + "<b class='headline'>" + data.title + "</b>"
                + (specialties ? "<span class='specialties'>" + specialties + "</span>" : "")
                + "</div>"
                + "<div class='profile-right'>"
                + "<div class='contacts'>"
                + "<a href='https://" + data.website + "'>" + data.website + "</a><br/>"
                + "<a href='mailto:" + data.email + "'>" + data.email + "</a><br/>"
                + "</div>"
                + "<div id='qrcodeBlock'><div id='qrcode'></div></div>"
                + "</div>"
                + "</div>"
                + "<div class='description'>" + data.description + "</div>"

            document.getElementById("PersonalInfo").innerHTML = html;
            document.title = user + ".pdf";

            var qrcode = new QRCode(document.getElementById("qrcode"), {
                text: data.website,
                width: 70,
                height: 70,
            })
            //new QRCode(document.getElementById("qrcode"), data.website);

        }

        function descHtml(d) {
            if (Array.isArray(d)) {
                return "<ul class='desc-list'>" + d.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
            }
            return d;
        }

        function setExperiences(data) {
            var htmlitem = "";
            data.forEach(elementitem => {
                htmlitem += "<div class='entry'>"
                    + "<div class='entry-header'><b>" + elementitem.title + "</b>"
                    + "<span class='entry-date'>" + elementitem.start + " a " + elementitem.end + "</span></div>"
                    + "<div class='entry-sub'>" + elementitem.employer + "</div>"
                    + (elementitem.description ? "<div class='entry-desc'>" + descHtml(elementitem.description) + "</div>" : "")
                    + "<i>" + elementitem.skills.toString() + "</i>"
                    + "</div>";
            });

            document.getElementById("Experience").classList.add("nocolumn");
            document.getElementById("Experience").innerHTML = "<div>" + htmlitem + "</div>";
        }

        function setDegree(data) {

            var div = document.getElementById("Degree");

            if (data.length == 0) {
                div.parentNode.style.display = "none";
                return;
            }

            var htmlitem = "";
            data.forEach(element => {
                if (!element.title.startsWith("--")) {
                    htmlitem += "<div class='entry'>"
                        + "<div class='entry-header'><b>" + element.title + "</b>"
                        + "<span class='entry-date'>" + element.start + " a " + element.end + "</span></div>"
                        + "<div class='entry-sub'>" + element.institution + "</div>"
                        + (element.description ? "<div class='entry-desc'>" + element.description + "</div>" : "")
                        + (element.skills ? "<i>" + element.skills.toString() + "</i>" : "")
                        + "</div>";
                }
            });
            div.classList.add("nocolumn");
            div.innerHTML = "<div>" + htmlitem + "</div>"
        }

        function setCourses(data) {

            var div = document.getElementById("Courses");

            if (data.length == 0) {
                div.parentNode.style.display = "none";
                return;
            }

            var htmlitem = "";
            data.forEach(element => {
                if (!element.title.startsWith("--")) {
                    htmlitem += "<div class='entry'>"
                        + "<div class='entry-header'><b>" + element.title + "</b>"
                        + "<span class='entry-date'>" + element.start + " a " + element.end + "</span></div>"
                        + "<div class='entry-sub'>" + element.institution + "</div>"
                        + (element.description ? "<div class='entry-desc'>" + element.description + "</div>" : "")
                        + "</div>";
                }
            });
            div.classList.add("nocolumn");
            div.innerHTML = "<div>" + htmlitem + "</div>"
        }

        function setupMenu() {
            document.querySelectorAll(".cv-menu-btn[data-target]").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    btn.classList.toggle("active");
                    document.body.classList.toggle("hide-" + btn.dataset.target, !btn.classList.contains("active"));
                });
            });
        }

        function setTitles(){

            if(user.includes("en")){
                document.getElementById("DegreeTitle").textContent = "Academic education";
                document.getElementById("CoursesTitle").textContent = "Technical courses and training";
                document.getElementById("ExperienceTitle").textContent = "Professional experience";
            }

        }