//Nomor 1
function nama() {
  for (let i = 1; i <= 50; i++) {
    console.log(i);
  }
}
nama();

try {
  nama();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


//while 1
let b = 1;
function angka() {
  while (b < 20) {
    b++;
    console.log(`tampilan angka B ${b}`);
  }
}
angka();

try {
  angka();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


//do while 1
function namaC() {
  let c = 1;
  do {
    console.log(`tampil c ${c}`);
    c++;
  } while (c < 20);
}
namaC();

try {
  namaC();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


// Nomor 2
function roti() {
  for (let i = 1; i <= 50; i++) {
    if (i % 2 === 1) {
      console.log(i);
    }
  }
}
roti();

try {
  roti();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


function roti2() {
  for (let i = 1; i <= 50; i++) {
    if (i % 2 === 1) {
      console.log(`ganjil ${i}`);
    } else {
      `genap${i}`;
    }
  }
}
roti2();

try {
  roti2();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


//while 2
function roti3() {
  for (let i = 1; i <= 50; i++) {
    if (i % 2 === 1) {
      console.log(i);
    }
  }
}
roti3();

try {
  roti3();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


// //do while
function makanan() {
  let donat = 1;
  do {
    if (donat % 2 != 0) {
      console.log(`genap donat ${donat}`);
    } else {
      console.log(`ganjil donat ${donat}`);
    }
    donat++;
  } while (donat < 50);
}
makanan();

try {
  makanan();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


//Nomor 3
function jul1 () {
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
}

try {
  jul1();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


// Nomor 4
function jul2 () {
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(`${i} bilangan genap`);
  } else {
    console.log(`${i} bilangan ganjil`);
  }
}
}

try {
  jul2();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}


//Nomor 5
function jul3 () {
let terbesar;
let terkecil;
let total = 0;

for (let i = 1; i <= 20; i++) {
  let bilangan = Number(prompt(`Masukkan bilangan ke-${i}:`));

  // Menentukan nilai awal pada perulangan ke-1
  if (i === 1) {
    terbesar = bilangan;
    terkecil = bilangan;
  } else {
    if (bilangan > terbesar) {
      terbesar = bilangan;
    }
    if (bilangan < terkecil) {
      terkecil = bilangan;
    }
  }

  total += bilangan;
}

let rataRata = total / 20;

console.log(`Bilangan Terbesar: ${terbesar}`);
console.log(`Bilangan Terkecil: ${terkecil}`);
console.log(`Rata-rata: ${rataRata}`);

}

try {
  jul3();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}

function year() {
  for (let i = 1600; i <= 2026; i++) {
    if (i % 400 === 0) {
      console.log("tahun kabisat " + i);
    } else if (i % 100 === 0) {
      console.log("bukan " + i);
    } else if (i % 4 === 0) {
      console.log("tahun kabisat " + i);
    } else {
      console.log("bukan " + i);
    }
  }
}
year();

try {
  year();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}

function tahun() {
  let a = 1600;
  while (a <= 2026) {
    if (a % 400 === 0) {
      console.log("tahun kabisat " + a);
    } else if (a % 100 === 0) {
      console.log("bukan " + a);
    } else if (a % 4 === 0) {
      console.log("tahun kabisat " + a);
    } else {
      console.log("bukan " + a);
    }
    a++;
  }
}
tahun();

try {
  tahun();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}

function abad() {
  let b = 1600;
  do {
    if (b % 400 === 0) {
      console.log("tahun kabisat " + b);
    } else if (b % 100 === 0) {
      console.log("bukan " + b);
    } else if (b % 4 === 0) {
      console.log("tahun kabisat " + b);
    } else {
      console.log("bukan " + b);
    }
    b++;
  } while (b <= 2026);
}
abad();

try {
  abad();
} catch (err) {
  alert("code error \n" + err.name + " " + err.message);
}
