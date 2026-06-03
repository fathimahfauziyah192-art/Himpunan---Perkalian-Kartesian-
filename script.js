function hitungKartesian() {

    let A = document
        .getElementById("setA")
        .value
        .split(",")
        .map(item => item.trim());

    let B = document
        .getElementById("setB")
        .value
        .split(",")
        .map(item => item.trim());

    if (
        A.length === 0 ||
        B.length === 0 ||
        A[0] === "" ||
        B[0] === ""
    ) {
        alert("Masukkan kedua himpunan terlebih dahulu!");
        return;
    }

    let hasil = [];

    for(let i = 0; i < A.length; i++){

        for(let j = 0; j < B.length; j++){

            hasil.push(
                `(${A[i]}, ${B[j]})`
            );

        }

    }

    document.getElementById("jumlah").innerHTML =
        `Jumlah anggota A × B = ${hasil.length}`;

    document.getElementById("output").innerHTML =
        `{ ${hasil.join(", ")} }`;
}