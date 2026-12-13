#!/usr/bin/env node
const prompt = require('prompt-sync')({ sigint: true })
const prompts = require('prompts')
const chalk = require('chalk')
const boxen = require('boxen')
const figlet = require('figlet')
const gradient = require('gradient-string')

function kotak(judul, teks, warna = '#22d3ee') {
    const isi = String(teks).split('\n')
    const konten = Math.max(...isi.map(l => l.length), judul.length)
    const w = konten + 4
    const tengah = t => {
        const sisi = w - t.length - 2
        const kiri = Math.floor(sisi / 2)
        return chalk.hex(warna)('╔' + '═'.repeat(kiri) + t + '═'.repeat(sisi - kiri) + '╗')
    }
    console.log(tengah(judul))
    for (const line of isi) {
        console.log(chalk.hex(warna)('║') + ' ' + chalk.white(line.padEnd(konten)) + ' ' + chalk.hex(warna)('║'))
    }
    console.log(chalk.hex(warna)('╚' + '═'.repeat(w - 2) + '╝'))
}

function tanyaY(teks) {
    console.log()
    kotak(' KONFIRMASI ', teks + '\n(jawab: y atau n)', '#a78bfa')
    return prompt(chalk.hex('#a78bfa')('  ▶ '))
}

function tanyaN(teks) {
    console.log()
    kotak(' INPUT ', teks, '#22d3ee')
    return prompt(chalk.hex('#22d3ee')('  ▶ '))
}

const banner = figlet.textSync('PENGKONDISIAN', { font: 'ANSI Shadow' })
const bannerContent = gradient(['#22d3ee', '#a78bfa']).multiline(banner)
console.log()
console.log(boxen(bannerContent, {
    padding: { left: 2, right: 2, top: 0, bottom: 0 },
    borderStyle: 'double',
    borderColor: '#22d3ee',
    title: ' STRUKTUR PENGKONDISIAN ',
    titleAlignment: 'center'
}))
console.log(chalk.dim('              Kumpulan Tugas Struktur Pengkondisian'))
console.log(chalk.dim('  Pilih nomor tugas dari menu di bawah'))
console.log()

function cekGanjilGenap() {
    let angka = Number(tanyaN("Masukkan angka: "))

    let hasil = angka % 2 === 0 ? "Genap" : "Ganjil"

    kotak("CEK GANJIL GENAP",
        `Angka: ${angka}\nHasil: ${hasil}`,
        '#22d3ee')
}

function nilaiTerbesarDuaInput() {
    let a = Number(tanyaN("Masukkan nilai a: "))
    let b = Number(tanyaN("Masukkan nilai b: "))

    let terbesar = a > b ? a : b

    kotak("NILAI TERBESAR",
        `Nilai a: ${a}\nNilai b: ${b}\nTerbesar: ${terbesar}`,
        '#22d3ee')
}

function cekKelipatan10() {
    let angka = Number(tanyaN("Masukkan angka: "))

    let hasil = angka % 10 === 0 ? "Kelipatan 10" : "Bukan Kelipatan 10"

    kotak("CEK KELIPATAN 10",
        `Angka: ${angka}\nHasil: ${hasil}`,
        '#22d3ee')
}

function statusZat() {
    let suhu = Number(tanyaN("Masukkan suhu (derajat Celcius): "))

    let status
    if (suhu <= 0) {
        status = "Padat"
    } else if (suhu >= 100) {
        status = "Gas"
    } else {
        status = "Cair"
    }

    kotak("STATUS ZAT",
        `Suhu: ${suhu} °C\nStatus: ${status}`,
        '#22d3ee')
}

function predikatNilai() {
    let nilai = Number(tanyaN("Masukkan nilai (0-100): "))

    let predikat
    if (nilai < 0 || nilai > 100) {
        predikat = "out of range"
    } else if (nilai >= 90) {
        predikat = "A"
    } else if (nilai >= 80) {
        predikat = "B"
    } else if (nilai >= 75) {
        predikat = "C"
    } else if (nilai >= 60) {
        predikat = "D"
    } else {
        predikat = "E"
    }

async function main() {
    while (true) {
        console.log(chalk.hex('#22d3ee')('╔' + '═'.repeat(19) + ' PILIH TUGAS ' + '═'.repeat(19) + '╗'))
        console.log(chalk.hex('#22d3ee')('║') + chalk.white('  Gunakan panah ↑↓ lalu tekan Enter'.padEnd(52)) + chalk.hex('#22d3ee')('║'))
        console.log(chalk.hex('#22d3ee')('╚' + '═'.repeat(52) + '╝'))

        const jawaban = await prompts({
            type: 'select',
            name: 'pilihan',
            message: chalk.cyan('Pilih tugas struktur pengkondisian:'),
            pageSize: 10,
            loop: true,
            choices: [
                { title: chalk.dim('──────────── TUGAS ────────────'), value: 0, disabled: true },
                { title: '  1.  Cek Ganjil Genap', value: 1 },
                { title: '  2.  Nilai Terbesar Dua Input', value: 2 },
                { title: '  3.  Cek Kelipatan 10', value: 3 },
                { title: '  4.  Status Zat', value: 4 },
                { title: '  5.  Predikat Nilai', value: 5 },
                { title: chalk.dim('──────────── KELUAR ────────────'), value: 0, disabled: true },
                { title: '  0.  Keluar', value: 0 }
            ]
        })

        console.log(chalk.hex('#22d3ee')('╚' + '═'.repeat(52) + '╝'))

        if (jawaban.pilihan === undefined || jawaban.pilihan === 0) {
            console.log(boxen(chalk.yellow('Sampai jumpa!'), {
                padding: 1,
                borderStyle: 'double',
                borderColor: 'yellow',
                title: ' KELUAR ',
                titleAlignment: 'center'
            }))
            return
        }

        switch (jawaban.pilihan) {
            case 1:
                cekGanjilGenap()
                break
            case 2:
                nilaiTerbesarDuaInput()
                break
            case 3:
                cekKelipatan10()
                break
            case 4:
                statusZat()
                break
            case 5:
                predikatNilai()
                break
            default:
                console.log(boxen('Pilihan tidak valid', {
                    padding: 1,
                    borderStyle: 'double',
                    borderColor: 'red',
                    title: ' ERROR ',
                    titleAlignment: 'center'
                }))
        }

        console.log()
        const kembali = tanyaY('Kembali ke menu utama? (y/n)')
        if (kembali.toLowerCase() !== 'y') {
            console.log(boxen(chalk.yellow('Sampai jumpa!'), {
                padding: 1,
                borderStyle: 'double',
                borderColor: 'yellow',
                title: ' KELUAR ',
                titleAlignment: 'center'
            }))
            break
        }
    }
}

main()
    kotak("PREDIKAT NILAI",
        `Nilai: ${nilai}\nPredikat: ${predikat}`,
        '#22d3ee')
}
