/**
 * Endpoint JSON read-only untuk web rekap kas.
 * Deploy sebagai Web app: Execute as "Me", Who has access "Anyone".
 */

const SHEET_ANGGOTA = "Anggota";
const SHEET_TRANSAKSI = "Transaksi";
const ZONA_WAKTU = "Asia/Jakarta";

function doGet() {
  try {
    return jsonResponse(bacaData());
  } catch (err) {
    return jsonResponse({ error: pesanError(err) });
  }
}

function bacaData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    generated_at: new Date().toISOString(),
    anggota: bacaTabel(ss, SHEET_ANGGOTA, [
      "id_anggota",
      "nama",
      "status",
      "tanggal_gabung",
      "catatan",
    ]).map(bacaAnggota),
    transaksi: bacaTabel(ss, SHEET_TRANSAKSI, [
      "id_transaksi",
      "tanggal",
      "jenis",
      "nominal",
      "id_anggota",
      "kategori",
      "keterangan",
      "periode",
      "status",
    ]).map(bacaTransaksi),
  };
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function bacaTabel(ss, namaSheet, wajib) {
  const sheet = ss.getSheetByName(namaSheet);
  if (!sheet) {
    throw new Error('Sheet "' + namaSheet + '" tidak ditemukan');
  }

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  const header = values[0].map(function (nama) {
    return String(nama).trim();
  });

  pastikanHeader(namaSheet, header, wajib);

  const hasil = [];
  for (let i = 1; i < values.length; i++) {
    const baris = values[i];
    const obj = {};
    let kosong = true;

    for (let j = 0; j < header.length; j++) {
      obj[header[j]] = baris[j];
      if (baris[j] !== "" && baris[j] !== null) kosong = false;
    }

    if (!kosong) {
      obj.__baris = i + 1;
      hasil.push(obj);
    }
  }

  return hasil;
}

function pastikanHeader(namaSheet, header, wajib) {
  const hilang = wajib.filter(function (nama) {
    return header.indexOf(nama) === -1;
  });

  if (hilang.length) {
    throw new Error(
      'Sheet "' +
        namaSheet +
        '" tidak punya header: ' +
        hilang.join(", ") +
        '. Header ditemukan: "' +
        header.join('", "') +
        '"',
    );
  }
}

// Sengaja tidak membaca nomor_hp agar data pribadi tidak pernah keluar.
function bacaAnggota(row) {
  return {
    id_anggota: teksWajib(row.id_anggota, "id_anggota", row.__baris),
    nama: teksWajib(row.nama, "nama", row.__baris),
    status: teksAtauDefault(row.status, "AKTIF"),
    tanggal_gabung: formatTanggalAtauNull(row.tanggal_gabung),
    catatan: teksAtauNull(row.catatan),
  };
}

function bacaTransaksi(row) {
  const jenis = teksWajib(row.jenis, "jenis", row.__baris).toUpperCase();
  if (jenis !== "MASUK" && jenis !== "KELUAR") {
    throw new Error(
      "Baris " + row.__baris + ": jenis harus MASUK atau KELUAR",
    );
  }

  return {
    id_transaksi: teksWajib(row.id_transaksi, "id_transaksi", row.__baris),
    tanggal: formatTanggalWajib(row.tanggal, row.__baris),
    jenis: jenis,
    nominal: keAngka(row.nominal, "nominal", row.__baris),
    id_anggota: teksAtauNull(row.id_anggota),
    kategori: teksAtauDefault(row.kategori, "LAIN"),
    keterangan: teksAtauNull(row.keterangan),
    periode: formatPeriodeAtauNull(row.periode),
    status: teksAtauDefault(row.status, "AKTIF"),
  };
}

function teksWajib(nilai, field, baris) {
  const teks = teksDari(nilai);
  if (!teks) {
    throw new Error("Baris " + baris + ": field " + field + " kosong");
  }
  return teks;
}

function teksAtauNull(nilai) {
  return teksDari(nilai) || null;
}

function teksAtauDefault(nilai, bawaan) {
  return teksDari(nilai) || bawaan;
}

function teksDari(nilai) {
  return String(nilai == null ? "" : nilai).trim();
}

function keAngka(nilai, field, baris) {
  if (typeof nilai === "number" && Number.isFinite(nilai)) return nilai;

  const teks = teksDari(nilai);
  if (!teks) {
    throw new Error("Baris " + baris + ": field " + field + " kosong");
  }

  const angka = Number(teks);
  if (!Number.isFinite(angka)) {
    throw new Error(
      "Baris " +
        baris +
        ": field " +
        field +
        ' harus angka (cell berisi "' +
        teks +
        '")',
    );
  }
  return angka;
}

function formatTanggalWajib(nilai, baris) {
  const tanggal = formatTanggal(nilai);
  if (!tanggal) {
    throw new Error("Baris " + baris + ": field tanggal kosong");
  }
  return tanggal;
}

function formatTanggalAtauNull(nilai) {
  return formatTanggal(nilai);
}

function formatTanggal(nilai) {
  if (nilai == null || nilai === "") return null;

  if (Object.prototype.toString.call(nilai) === "[object Date]") {
    return Utilities.formatDate(nilai, ZONA_WAKTU, "yyyy-MM-dd");
  }

  return teksAtauNull(nilai);
}

function formatPeriodeAtauNull(nilai) {
  if (nilai == null || nilai === "") return null;

  if (Object.prototype.toString.call(nilai) === "[object Date]") {
    return Utilities.formatDate(nilai, ZONA_WAKTU, "yyyy-MM");
  }

  return teksAtauNull(nilai);
}

function pesanError(err) {
  return String(err && err.message ? err.message : err);
}

function testGetData() {
  Logger.log(JSON.stringify(bacaData(), null, 2));
}
