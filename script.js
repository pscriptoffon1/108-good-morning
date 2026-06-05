function f1() {
    var inp = document.getElementById("inp").value;
    var out = document.getElementById("res");
    let a = document.getElementById("sel1").value;

    let h = new Date().getHours();

    if (a === "зима") {
        if (h < 9) {
            out.innerHTML = "Доброе утро: " + inp;
            document.body.style.backgroundImage = "url('https://static.vecteezy.com/system/resources/previews/028/561/056/non_2x/cozy-morning-winter-background-free-photo.jpg')";
            document.body.style.color = "red";
        } else if (h < 18) {
            out.innerHTML = "Добрый день: " + inp;
            document.body.style.backgroundImage = "url('https://photos.lifeisphoto.ru/22/0/224182-6602.jpg')";
            document.body.style.color = "black";
        } else if (h < 23) {
            out.innerHTML = "Добрый вечер: " + inp;
            document.body.style.backgroundImage = "url('https://i.pinimg.com/originals/54/38/e8/5438e8547c8520657b35d927f3b3637d.jpg?nii=t')";
            document.body.style.color = "red";
        } else {
            out.innerHTML = "Доброй ночи: " + inp;
            document.body.style.backgroundImage = "url('https://img.freepik.com/free-photo/beautiful-landscape-with-blue-sky_23-2151906855.jpg')";
            document.body.style.color = "white";
        }
    }
    if (a === "весна") {
        if (h < 9) {
            out.innerHTML = "Доброе утро: " + inp;
            document.body.style.backgroundImage = "url('https://avatars.mds.yandex.net/i?id=189d835cb095f81f53ac997f3965d00f_l-4964375-images-thumbs&n=13')";
            document.body.style.color = "red";
        } else if (h < 18) {
            out.innerHTML = "Добрый день: " + inp;
            document.body.style.backgroundImage = "url('https://avatars.mds.yandex.net/i?id=9749d384ef3596752b7ce512cfddbc96_l-7552315-images-thumbs&n=13')";
            document.body.style.color = "black";
        } else if (h < 23) {
            out.innerHTML = "Добрый вечер: " + inp;
            document.body.style.backgroundImage = "url('https://img.freepik.com/premium-photo/dusk-sky-background-evening-with-beautiful-orange-sunlight-cloud-dark-blue-twilight_43514-1983.jpg')";
            document.body.style.color = "red";
        } else {
            out.innerHTML = "Доброй ночи: " + inp;
            document.body.style.backgroundImage = "url('https://img.freepik.com/free-photo/beautiful-landscape-with-blue-sky_23-2151906855.jpg')";
            document.body.style.color = "white";
        }
    }

    document.body.style.backgroundSize = "cover";
}
