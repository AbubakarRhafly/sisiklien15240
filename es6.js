    // json = isinya object atau array atau keduanya

    // object data diri
    const mahasiswa = {
        nama: "Abubakar Rhalfy Eka Putera",
        nim: "A11.2023.15240",
        umur: 20,
        status: true,
        hobby: ["mabar", "riding", "turu"],
        matkul: [
            {
                matkulId: 4501,
                matkulNama: "Pemsik",
                sks: 3,
                nilai: 90
            },
            {
                matkulId: 4111,
                matkulNama: "daspro",
                sks: 4,
                nilai: 80
            }
        ]
    }

    console.log(mahasiswa);


    //const {nama,nim} = mahasiswa;
    //console.log(nama + ' - ' + nim);

    const {nama,nim,status,hobby,matkul} = mahasiswa;
    console.log("Nama saya: " + nama + ' - ' + nim);

    const [hobi1, hobi2] = mahasiswa.hobby;
    console.log("hobby sumber cuan saya: " + hobi1 + " dan " + hobi2);

    console.log(`hobby sumber cuan saya: ${hobi1} dan ${hobi2}`);

    const newhobby = "yusha";

    const updatehobby = [...hobby, newhobby, "palo"];
    console.log(`ingpo hobby baru: ${updatehobby}`);

    const jumlah = (a,b) => a+b;

    console.log(`gas ngitung 1 + 2 = ${jumlah(1,2)}`);

    const statusMhs = status ? "aktif" : "non-aktif"
    console.log(`status watashi ${statusMhs}`);

    const aktifMhs = mahasiswa.organisasi || "rung";
    console.log(`ikut organisasi po ra? ${aktifMhs}`);

    // ES6 - array method (map, filter, reduce)
    const namaMatkul = matkul.map((m) => m.matkulNama);
    console.log(namaMatkul);

    const listMhs = [
        {nim: '2012', nama: 'abubakar', status: true},
        {nim: '2014', nama: 'della', status: true},
        {nim: '2016', nama: 'nisa', status: false},
    ]

    const mhsValid = listMhs.filter((m) => m.status);
    console.log(mhsValid);

    const totalSks = matkul.reduce((total,m) => total + m.sks, 0);
    console.log(totalSks);
