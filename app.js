/* Sınav Sayacı – uygulama kodu
 * SINAV_VERISI: ÖSYM sınav takviminden alınan sınavlar (2026-12-20).
 * Takvim güncellenince yalnızca bu değişkeni değiştirmeniz yeterli.
 */
const SINAV_VERISI = {
 "generatedFrom": "https://www.osym.gov.tr/Sayfa/SinavTakvimi",
 "generatedAt": "2026-12-20T09:26:11.137335Z",
 "exams": [
  {
   "id": "e-yds-2026-1-ingilizce-20260124",
   "name": "e-YDS 2026/1 İngilizce",
   "date": "2026-01-24T07:15:00.000Z",
   "applicationStart": "2026-01-07T11:00:00.000Z",
   "applicationEnd": "2026-01-15T20:59:00.000Z",
   "resultDate": "2026-01-23T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-tep-2026-1-ingilizce-20260131",
   "name": "e-TEP 2026/1 İngilizce",
   "date": "2026-01-31T10:45:00.000Z",
   "applicationStart": "2026-01-14T11:00:00.000Z",
   "applicationEnd": "2026-01-22T20:59:00.000Z",
   "resultDate": "2026-02-26T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "e-yds-2026-2-ingilizce-20260214",
   "name": "e-YDS 2026/2 İngilizce",
   "date": "2026-02-14T07:15:00.000Z",
   "applicationStart": "2026-01-27T21:00:00.000Z",
   "applicationEnd": "2026-02-05T20:59:00.000Z",
   "resultDate": "2026-02-13T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2026-msu-20260301",
   "name": "2026-MSÜ",
   "date": "2026-03-01T07:15:00.000Z",
   "applicationStart": "2026-01-05T07:30:00.000Z",
   "applicationEnd": "2026-01-29T20:59:00.000Z",
   "resultDate": "2026-03-23T21:00:00.000Z",
   "shortName": "MSÜ"
  },
  {
   "id": "2026-guy-20260307",
   "name": "2026-GUY",
   "date": "2026-03-07T07:15:00.000Z",
   "applicationStart": "2026-02-01T21:00:00.000Z",
   "applicationEnd": "2026-02-05T20:59:00.000Z",
   "resultDate": "2026-03-26T21:00:00.000Z",
   "shortName": "GUY"
  },
  {
   "id": "2026-yokdil-1-20260308",
   "name": "2026-YÖKDİL/1",
   "date": "2026-03-08T07:15:00.000Z",
   "applicationStart": "2026-01-20T21:00:00.000Z",
   "applicationEnd": "2026-01-29T20:59:00.000Z",
   "resultDate": "2026-04-07T21:00:00.000Z",
   "shortName": "YÖKDİL"
  },
  {
   "id": "2026-meb-ekys-20260315",
   "name": "2026-MEB-EKYS",
   "date": "2026-03-15T07:15:00.000Z",
   "applicationStart": "2026-01-29T21:00:00.000Z",
   "applicationEnd": "2026-02-05T20:59:00.000Z",
   "resultDate": "2026-04-08T21:00:00.000Z",
   "shortName": "MEB-EKYS"
  },
  {
   "id": "2026-sts-tip-doktorlugu-1-donem-20260315",
   "name": "2026-STS Tıp Doktorluğu 1. Dönem",
   "date": "2026-03-15T07:15:00.000Z",
   "applicationStart": "2026-01-27T21:00:00.000Z",
   "applicationEnd": "2026-02-05T20:59:00.000Z",
   "resultDate": "2026-04-14T21:00:00.000Z",
   "shortName": "STS Tıp"
  },
  {
   "id": "2026-tus-1-donem-20260315",
   "name": "2026-TUS 1. Dönem",
   "date": "2026-03-15T07:15:00.000Z",
   "applicationStart": "2026-01-27T21:00:00.000Z",
   "applicationEnd": "2026-02-05T20:59:00.000Z",
   "resultDate": "2026-04-14T21:00:00.000Z",
   "shortName": "TUS"
  },
  {
   "id": "2026-dib-mbsts-20260329",
   "name": "2026-DİB-MBSTS",
   "date": "2026-03-29T07:15:00.000Z",
   "applicationStart": "2026-02-10T21:00:00.000Z",
   "applicationEnd": "2026-02-19T20:59:00.000Z",
   "resultDate": "2026-04-15T21:00:00.000Z",
   "shortName": "DİB-MBSTS"
  },
  {
   "id": "2026-yds-1-20260405",
   "name": "2026-YDS/1",
   "date": "2026-04-05T07:15:00.000Z",
   "applicationStart": "2026-02-17T21:00:00.000Z",
   "applicationEnd": "2026-02-26T20:59:00.000Z",
   "resultDate": "2026-04-29T21:00:00.000Z",
   "shortName": "YDS"
  },
  {
   "id": "2026-tr-yos-1-20260412",
   "name": "2026-TR-YÖS/1",
   "date": "2026-04-12T07:15:00.000Z",
   "applicationStart": "2026-01-14T08:50:00.000Z",
   "applicationEnd": "2026-02-03T20:59:00.000Z",
   "resultDate": "2026-05-06T21:00:00.000Z",
   "shortName": "TR-YÖS"
  },
  {
   "id": "e-yds-2026-3-farsca-yunanca-bulgarca-20260418",
   "name": "e-YDS 2026/3 Farsça/Yunanca/Bulgarca",
   "date": "2026-04-18T07:15:00.000Z",
   "applicationStart": "2026-02-18T21:00:00.000Z",
   "applicationEnd": "2026-04-09T20:59:00.000Z",
   "resultDate": "2026-04-17T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2026-ekpss-20260419",
   "name": "2026-EKPSS",
   "date": "2026-04-19T07:15:00.000Z",
   "applicationStart": "2026-02-03T21:00:00.000Z",
   "applicationEnd": "2026-02-24T20:59:00.000Z",
   "resultDate": "2026-05-13T21:00:00.000Z",
   "shortName": "EKPSS"
  },
  {
   "id": "e-tep-2026-2-ingilizce-20260425",
   "name": "e-TEP 2026/2 İngilizce",
   "date": "2026-04-25T07:15:00.000Z",
   "applicationStart": "2026-04-06T21:00:00.000Z",
   "applicationEnd": "2026-04-15T20:59:00.000Z",
   "resultDate": "2026-05-21T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "2026-dus-1-donem-20260426",
   "name": "2026-DUS 1.Dönem",
   "date": "2026-04-26T07:15:00.000Z",
   "applicationStart": "2026-03-09T21:00:00.000Z",
   "applicationEnd": "2026-03-17T20:59:00.000Z",
   "resultDate": "2026-05-21T21:00:00.000Z",
   "shortName": "DUS"
  },
  {
   "id": "2026-hmgs-1-20260426",
   "name": "2026-HMGS/1",
   "date": "2026-04-26T07:15:00.000Z",
   "applicationStart": "2026-03-08T21:00:00.000Z",
   "applicationEnd": "2026-03-17T20:59:00.000Z",
   "resultDate": "2026-05-11T12:00:00.000Z",
   "shortName": "HMGS"
  },
  {
   "id": "2026-sts-dis-hekimligi-1-donem-20260426",
   "name": "2026-STS Diş Hekimliği 1.Dönem",
   "date": "2026-04-26T07:15:00.000Z",
   "applicationStart": "2026-03-09T21:00:00.000Z",
   "applicationEnd": "2026-03-17T20:59:00.000Z",
   "resultDate": "2026-05-21T21:00:00.000Z",
   "shortName": "STS Diş Hekimliği"
  },
  {
   "id": "e-yds-2026-4-ingilizce-20260502",
   "name": "e-YDS 2026/4 İngilizce",
   "date": "2026-05-02T07:15:00.000Z",
   "applicationStart": "2026-04-13T21:00:00.000Z",
   "applicationEnd": "2026-04-22T20:59:00.000Z",
   "resultDate": "2026-05-01T21:00:00.000Z",
   "shortName": "e-YDS "
  },
  {
   "id": "2026-ydus-20260502",
   "name": "2026-YDUS",
   "date": "2026-05-02T07:15:00.000Z",
   "applicationStart": "2026-03-12T21:00:00.000Z",
   "applicationEnd": "2026-03-23T20:59:00.000Z",
   "resultDate": "2026-06-03T21:00:00.000Z",
   "shortName": "YDUS"
  },
  {
   "id": "e-yds-2026-5-ispanyolca-italyanca-20260503",
   "name": "e-YDS 2026/5 İspanyolca/İtalyanca",
   "date": "2026-05-03T07:15:00.000Z",
   "applicationStart": "2026-02-18T21:00:00.000Z",
   "applicationEnd": "2026-04-22T20:59:00.000Z",
   "resultDate": "2026-05-02T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2026-e-ydts-20260509",
   "name": "2026 e-YDTS",
   "date": "2026-05-09T07:15:00.000Z",
   "applicationStart": "2026-04-15T21:00:00.000Z",
   "applicationEnd": "2026-04-28T20:59:00.000Z",
   "resultDate": "2026-06-09T21:00:00.000Z",
   "shortName": "e-YDTS"
  },
  {
   "id": "2026-ales-1-20260510",
   "name": "2026-ALES/1",
   "date": "2026-05-10T07:15:00.000Z",
   "applicationStart": "2026-03-24T21:00:00.000Z",
   "applicationEnd": "2026-04-02T20:59:00.000Z",
   "resultDate": "2026-06-04T21:00:00.000Z",
   "shortName": "ALES"
  },
  {
   "id": "e-yokdil-2026-1-ingilizce-sosyal-bilimler-20260516",
   "name": "e-YÖKDİL 2026/1 İngilizce-Sosyal Bilimler",
   "date": "2026-05-16T07:15:00.000Z",
   "applicationStart": "2026-04-28T21:00:00.000Z",
   "applicationEnd": "2026-05-07T20:59:00.000Z",
   "resultDate": "2026-05-15T21:00:00.000Z",
   "shortName": "e-YÖKDİL"
  },
  {
   "id": "e-yokdil-2026-2-ingilizce-saglik-bilimleri-20260517",
   "name": "e-YÖKDİL 2026/2 İngilizce-Sağlık Bilimleri",
   "date": "2026-05-17T07:15:00.000Z",
   "applicationStart": "2026-04-28T21:00:00.000Z",
   "applicationEnd": "2026-05-07T20:59:00.000Z",
   "resultDate": "2026-05-16T21:00:00.000Z",
   "shortName": "e-YÖKDİL"
  },
  {
   "id": "e-yokdil-2026-3-ingilizce-fen-bilimleri-20260606",
   "name": "e-YÖKDİL 2026/3 İngilizce-Fen Bilimleri",
   "date": "2026-06-06T07:15:00.000Z",
   "applicationStart": "2026-04-28T21:00:00.000Z",
   "applicationEnd": "2026-05-20T20:59:00.000Z",
   "resultDate": "2026-06-05T21:00:00.000Z",
   "shortName": "e-YÖKDİL"
  },
  {
   "id": "2026-sts-ogretmenlik-20260613",
   "name": "2026-STS Öğretmenlik",
   "date": "2026-06-13T07:15:00.000Z",
   "applicationStart": "2026-04-28T21:00:00.000Z",
   "applicationEnd": "2026-05-06T20:59:00.000Z",
   "resultDate": "2026-06-24T21:00:00.000Z",
   "shortName": "STS Öğretmenlik"
  },
  {
   "id": "2026-yks-1-oturum-tyt--20260620",
   "name": "2026-YKS 1. Oturum (TYT)",
   "date": "2026-06-20T07:15:00.000Z",
   "applicationStart": "2026-02-05T21:00:00.000Z",
   "applicationEnd": "2026-03-02T20:59:00.000Z",
   "resultDate": "2026-07-21T03:00:00.000Z",
   "shortName": "YKS"
  },
  {
   "id": "2026-yks-2-oturum-ayt--20260621",
   "name": "2026-YKS 2. Oturum (AYT)",
   "date": "2026-06-21T07:15:00.000Z",
   "applicationStart": "2026-02-05T21:00:00.000Z",
   "applicationEnd": "2026-03-02T20:59:00.000Z",
   "resultDate": "2026-07-21T03:00:00.000Z",
   "shortName": "YKS"
  },
  {
   "id": "2026-yks-3-oturum-ydt--20260621",
   "name": "2026-YKS 3. Oturum (YDT)",
   "date": "2026-06-21T07:15:00.000Z",
   "applicationStart": "2026-02-05T21:00:00.000Z",
   "applicationEnd": "2026-03-02T20:59:00.000Z",
   "resultDate": "2026-07-21T03:00:00.000Z",
   "shortName": "YKS"
  },
  {
   "id": "e-yds-2026-6-ingilizce-20260627",
   "name": "e-YDS 2026/6 İngilizce",
   "date": "2026-06-27T07:15:00.000Z",
   "applicationStart": "2026-06-09T21:00:00.000Z",
   "applicationEnd": "2026-06-18T20:59:00.000Z",
   "resultDate": "2026-06-26T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-yds-2026-7-arapca-rusca-20260628",
   "name": "e-YDS 2026/7 Arapça/Rusça",
   "date": "2026-06-28T07:15:00.000Z",
   "applicationStart": "2026-06-08T21:00:00.000Z",
   "applicationEnd": "2026-06-18T20:59:00.000Z",
   "resultDate": "2026-06-27T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-yds-2026-8-almanca-fransizca-20260704",
   "name": "e-YDS 2026/8 Almanca/Fransızca",
   "date": "2026-07-04T07:15:00.000Z",
   "applicationStart": "2026-06-15T21:00:00.000Z",
   "applicationEnd": "2026-06-25T20:59:00.000Z",
   "resultDate": "2026-07-03T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-tep-2026-3-ingilizce-20260718",
   "name": "e-TEP 2026/3 İngilizce",
   "date": "2026-07-18T07:15:00.000Z",
   "applicationStart": "2026-06-30T21:00:00.000Z",
   "applicationEnd": "2026-07-09T20:59:00.000Z",
   "resultDate": "2026-08-17T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "2026-dgs-20260719",
   "name": "2026-DGS",
   "date": "2026-07-19T07:15:00.000Z",
   "applicationStart": "2026-05-14T21:00:00.000Z",
   "applicationEnd": "2026-06-02T20:59:00.000Z",
   "resultDate": "2026-08-12T21:00:00.000Z",
   "shortName": "DGS"
  },
  {
   "id": "2026-meb-ags-akademi-giris-sinavi-ags-ogretmenlik-alan-bilgisi-testi-oabt--20260726",
   "name": "2026-MEB-AGS (Akademi Giriş Sınavı (AGS), Öğretmenlik Alan Bilgisi Testi (ÖABT))",
   "date": "2026-07-26T07:15:00.000Z",
   "applicationStart": "2026-05-07T21:00:00.000Z",
   "applicationEnd": "2026-05-20T20:59:00.000Z",
   "resultDate": "2026-08-25T21:00:00.000Z",
   "shortName": "MEB-AGS"
  },
  {
   "id": "2026-ales-2-20260802",
   "name": "2026-ALES/2",
   "date": "2026-08-02T07:15:00.000Z",
   "applicationStart": "2026-06-09T21:00:00.000Z",
   "applicationEnd": "2026-06-18T20:59:00.000Z",
   "resultDate": "2026-08-13T21:00:00.000Z",
   "shortName": "ALES"
  },
  {
   "id": "2026-yokdil-2-20260809",
   "name": "2026-YÖKDİL/2",
   "date": "2026-08-09T07:15:00.000Z",
   "applicationStart": "2026-06-15T21:00:00.000Z",
   "applicationEnd": "2026-06-24T20:59:00.000Z",
   "resultDate": "2026-08-20T13:00:00.000Z",
   "shortName": "YÖKDİL"
  },
  {
   "id": "2026-ozyes-20260815",
   "name": "2026-ÖZYES",
   "date": "2026-08-15T07:15:00.000Z",
   "applicationStart": "2026-07-23T11:30:00.000Z",
   "applicationEnd": "2026-07-28T20:59:00.000Z",
   "resultDate": "2026-09-08T21:00:00.000Z",
   "note": "15.8.2026 – 18.8.2026 tarihleri arasında",
   "shortName": "ÖZYES"
  },
  {
   "id": "e-yds-2026-9-ingilizce-20260822",
   "name": "e-YDS 2026/9 İngilizce",
   "date": "2026-08-22T07:15:00.000Z",
   "applicationStart": "2026-08-05T11:00:00.000Z",
   "applicationEnd": "2026-08-13T20:59:00.000Z",
   "resultDate": "2026-08-21T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2026-sts-tip-doktorlugu-2-donem-20260823",
   "name": "2026-STS Tıp Doktorluğu 2. Dönem",
   "date": "2026-08-23T07:15:00.000Z",
   "applicationStart": "2026-07-07T21:00:00.000Z",
   "applicationEnd": "2026-07-16T20:59:00.000Z",
   "resultDate": "2026-09-16T21:00:00.000Z",
   "shortName": "STS Tıp"
  },
  {
   "id": "2026-tus-2-donem-20260823",
   "name": "2026-TUS 2. Dönem",
   "date": "2026-08-23T07:15:00.000Z",
   "applicationStart": "2026-07-07T21:00:00.000Z",
   "applicationEnd": "2026-07-16T20:59:00.000Z",
   "resultDate": "2026-09-16T21:00:00.000Z",
   "shortName": "TUS"
  },
  {
   "id": "2026-kpss-lisans-genel-yetenek-genel-kultur--20260906",
   "name": "2026-KPSS Lisans (Genel Yetenek-Genel Kültür)",
   "date": "2026-09-06T07:15:00.000Z",
   "applicationStart": "2026-06-30T21:00:00.000Z",
   "applicationEnd": "2026-07-13T20:59:00.000Z",
   "resultDate": "2026-10-06T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "2026-kpss-lisans-alan-bilgisi-1-gun-20260912",
   "name": "2026-KPSS Lisans (Alan Bilgisi) 1. gün",
   "date": "2026-09-12T07:15:00.000Z",
   "applicationStart": "2026-06-30T21:00:00.000Z",
   "applicationEnd": "2026-07-13T20:59:00.000Z",
   "resultDate": "2026-10-06T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "2026-kpss-lisans-alan-bilgisi-2-gun-20260913",
   "name": "2026-KPSS Lisans (Alan Bilgisi) 2. gün",
   "date": "2026-09-13T07:15:00.000Z",
   "applicationStart": "2026-06-30T21:00:00.000Z",
   "applicationEnd": "2026-07-13T20:59:00.000Z",
   "resultDate": "2026-10-06T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "e-ydts-2-turkce-20260919",
   "name": "e-YDTS/2 Türkçe",
   "date": "2026-09-19T07:15:00.000Z",
   "applicationStart": "2026-09-01T11:00:00.000Z",
   "applicationEnd": "2026-09-14T20:59:00.000Z",
   "resultDate": "2026-10-15T21:00:00.000Z",
   "shortName": "e-YDTS"
  },
  {
   "id": "e-yds-2026-10-ingilizce-20260926",
   "name": "e-YDS 2026/10 İngilizce",
   "date": "2026-09-26T10:45:00.000Z",
   "applicationStart": "2026-09-09T11:00:00.000Z",
   "applicationEnd": "2026-09-17T20:59:00.000Z",
   "resultDate": "2026-09-25T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2026-hmgs-2-20260927",
   "name": "2026-HMGS/2",
   "date": "2026-09-27T07:15:00.000Z",
   "applicationStart": "2026-08-11T06:30:00.000Z",
   "applicationEnd": "2026-08-19T20:59:00.000Z",
   "resultDate": "2026-10-20T21:00:00.000Z",
   "shortName": "HMGS"
  },
  {
   "id": "2026-iyos-20260927",
   "name": "2026-İYÖS",
   "date": "2026-09-27T07:15:00.000Z",
   "applicationStart": "2026-08-10T21:00:00.000Z",
   "applicationEnd": "2026-08-19T20:59:00.000Z",
   "resultDate": "2026-10-20T21:00:00.000Z",
   "shortName": "İYÖS"
  },
  {
   "id": "2026-kpss-on-lisans-20261004",
   "name": "2026-KPSS Ön Lisans",
   "date": "2026-10-04T07:15:00.000Z",
   "applicationStart": "2026-07-29T06:45:00.000Z",
   "applicationEnd": "2026-08-10T20:59:00.000Z",
   "resultDate": "2026-10-29T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "2026-tr-yos-2-20261011",
   "name": "2026-TR-YÖS/2",
   "date": "2026-10-11T07:15:00.000Z",
   "applicationStart": "2026-07-09T07:00:00.000Z",
   "applicationEnd": "2026-08-03T20:59:00.000Z",
   "resultDate": "2026-11-04T21:00:00.000Z",
   "shortName": "TR-YÖS"
  },
  {
   "id": "e-yds-2026-11-farsca-ingilizce-20261017",
   "name": "e-YDS 2026/11 Farsça/İngilizce",
   "date": "2026-10-17T07:15:00.000Z",
   "applicationStart": "2026-09-30T11:00:00.000Z",
   "applicationEnd": "2026-10-08T20:59:00.000Z",
   "resultDate": "2026-10-16T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2026-bkubts-20261018",
   "name": "2026-BKUBTS",
   "date": "2026-10-18T07:15:00.000Z",
   "applicationStart": "2026-09-02T07:00:00.000Z",
   "applicationEnd": "2026-09-10T20:59:00.000Z",
   "resultDate": "2026-11-10T21:00:00.000Z",
   "shortName": "BKUBTS"
  },
  {
   "id": "2026-kpss-ortaogretim-20261025",
   "name": "2026-KPSS Ortaöğretim",
   "date": "2026-10-25T07:15:00.000Z",
   "applicationStart": "2026-08-27T07:00:00.000Z",
   "applicationEnd": "2026-09-08T20:59:00.000Z",
   "resultDate": "2026-11-18T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "2026-sayistay-eleme-20261031",
   "name": "2026-Sayıştay Eleme",
   "date": "2026-10-31T07:15:00.000Z",
   "applicationStart": "2026-09-09T07:30:00.000Z",
   "applicationEnd": "2026-09-17T20:59:00.000Z",
   "resultDate": "2026-11-18T21:00:00.000Z",
   "shortName": "Sayıştay Eleme"
  },
  {
   "id": "2026-kpss-din-hizmetleri-alan-bilgisi-testi-dhbt--20261101",
   "name": "2026-KPSS Din Hizmetleri Alan Bilgisi Testi (DHBT)",
   "date": "2026-11-01T07:15:00.000Z",
   "applicationStart": "2026-09-22T07:40:00.000Z",
   "applicationEnd": "2026-09-30T20:59:00.000Z",
   "resultDate": "2026-11-24T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "2026-sts-dis-hekimligi-2-donem-20261101",
   "name": "2026-STS Diş Hekimliği 2.Dönem",
   "date": "2026-11-01T07:15:00.000Z",
   "applicationStart": "2026-09-15T21:00:00.000Z",
   "applicationEnd": "2026-09-24T20:59:00.000Z",
   "resultDate": "2026-11-25T21:00:00.000Z",
   "shortName": "STS Diş Hekimliği"
  },
  {
   "id": "2026-dus-2-donem-20261101",
   "name": "2026-DUS 2.Dönem",
   "date": "2026-11-01T07:15:00.000Z",
   "applicationStart": "2026-09-15T21:00:00.000Z",
   "applicationEnd": "2026-09-24T20:59:00.000Z",
   "resultDate": "2026-11-25T21:00:00.000Z",
   "shortName": "DUS"
  },
  {
   "id": "2026-eus-20261107",
   "name": "2026-EUS",
   "date": "2026-11-07T07:15:00.000Z",
   "applicationStart": "2026-09-23T07:30:00.000Z",
   "applicationEnd": "2026-10-01T20:59:00.000Z",
   "resultDate": "2026-11-26T21:00:00.000Z",
   "shortName": "EUS"
  },
  {
   "id": "2026-sts-eczacilik-20261107",
   "name": "2026-STS Eczacılık",
   "date": "2026-11-07T07:15:00.000Z",
   "applicationStart": "2026-09-23T07:30:00.000Z",
   "applicationEnd": "2026-10-01T20:59:00.000Z",
   "resultDate": "2026-11-26T21:00:00.000Z",
   "shortName": "STS Eczacılık"
  },
  {
   "id": "e-tep-2026-4-ingilizce-20261114",
   "name": "e-TEP 2026/4 İngilizce",
   "date": "2026-11-14T10:45:00.000Z",
   "applicationStart": "2026-10-27T11:00:00.000Z",
   "applicationEnd": "2026-11-05T20:59:00.000Z",
   "resultDate": "2026-12-08T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "2026-guy-2-20261121",
   "name": "2026-GUY/2",
   "date": "2026-11-21T07:15:00.000Z",
   "applicationStart": "2026-10-29T21:00:00.000Z",
   "applicationEnd": "2026-11-03T20:59:00.000Z",
   "resultDate": "2026-12-09T21:00:00.000Z",
   "shortName": "GUY"
  },
  {
   "id": "2026-yds-2-20261122",
   "name": "2026-YDS/2",
   "date": "2026-11-22T07:15:00.000Z",
   "applicationStart": "2026-09-30T07:00:00.000Z",
   "applicationEnd": "2026-10-08T20:59:00.000Z",
   "resultDate": "2026-12-07T21:00:00.000Z",
   "shortName": "YDS"
  },
  {
   "id": "2026-yok-ykds-20261128",
   "name": "2026-YÖK-YKDS",
   "date": "2026-11-28T10:45:00.000Z",
   "applicationStart": "2026-10-01T12:30:00.000Z",
   "applicationEnd": "2026-10-14T20:59:00.000Z",
   "resultDate": "2026-12-17T21:00:00.000Z",
   "shortName": "YÖK-YKDS"
  },
  {
   "id": "2026-ales-3-20261129",
   "name": "2026-ALES/3",
   "date": "2026-11-29T07:15:00.000Z",
   "applicationStart": "2026-10-07T13:00:00.000Z",
   "applicationEnd": "2026-10-15T20:59:00.000Z",
   "resultDate": "2026-12-16T21:00:00.000Z",
   "shortName": "ALES"
  },
  {
   "id": "2026-icra-20261205",
   "name": "2026-İcra",
   "date": "2026-12-05T07:15:00.000Z",
   "applicationStart": "2026-10-20T07:00:00.000Z",
   "applicationEnd": "2026-10-26T20:59:00.000Z",
   "resultDate": "2026-12-24T21:00:00.000Z",
   "shortName": "İCRA"
  },
  {
   "id": "e-yds-2026-12-ingilizce-20261219",
   "name": "e-YDS 2026/12 İngilizce",
   "date": "2026-12-19T07:15:00.000Z",
   "applicationStart": "2026-12-01T21:00:00.000Z",
   "applicationEnd": "2026-12-10T20:59:00.000Z",
   "resultDate": "2026-12-18T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2026-sayistay-yazili-1-gun-20261226",
   "name": "2026-Sayıştay Yazılı 1.Gün",
   "date": "2026-12-26T07:15:00.000Z",
   "resultDate": "2027-01-26T21:00:00.000Z",
   "shortName": "Sayıştay Yazılı"
  },
  {
   "id": "2026-sayistay-yazili-2-gun-20261227",
   "name": "2026-Sayıştay Yazılı 2.Gün",
   "date": "2026-12-27T07:15:00.000Z",
   "resultDate": "2027-01-26T21:00:00.000Z",
   "shortName": "Sayıştay Yazılı"
  },
  {
   "id": "e-yds-2027-1-ingilizce-20270116",
   "name": "e-YDS 2027/1 İngilizce",
   "date": "2027-01-16T07:15:00.000Z",
   "applicationStart": "2027-01-03T21:00:00.000Z",
   "applicationEnd": "2027-01-07T20:59:00.000Z",
   "resultDate": "2027-01-15T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-tep-2027-1-ingilizce-20270130",
   "name": "e-TEP 2027/1 İngilizce",
   "date": "2027-01-30T07:15:00.000Z",
   "applicationStart": "2027-01-05T21:00:00.000Z",
   "applicationEnd": "2027-01-13T20:59:00.000Z",
   "resultDate": "2027-02-25T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "2027-kaymakamlik-20270131",
   "name": "2027-Kaymakamlık",
   "date": "2027-01-31T07:15:00.000Z",
   "applicationStart": "2026-12-16T07:00:00.000Z",
   "applicationEnd": "2026-12-21T20:59:00.000Z",
   "resultDate": "2027-02-23T21:00:00.000Z",
   "shortName": "Kaymakamlık"
  },
  {
   "id": "e-yds-2027-2-ingilizce-20270206",
   "name": "e-YDS 2027/2 İngilizce",
   "date": "2027-02-06T07:15:00.000Z",
   "applicationStart": "2027-01-19T21:00:00.000Z",
   "applicationEnd": "2027-01-28T20:59:00.000Z",
   "resultDate": "2027-02-05T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2027-meb-ekys-20270221",
   "name": "2027-MEB-EKYS",
   "date": "2027-02-21T07:15:00.000Z",
   "applicationStart": "2027-01-05T21:00:00.000Z",
   "applicationEnd": "2027-01-13T20:59:00.000Z",
   "resultDate": "2027-03-18T21:00:00.000Z",
   "shortName": "MEB-EKYS"
  },
  {
   "id": "2027-dguy-20270227",
   "name": "2027-DGUY",
   "date": "2027-02-27T07:15:00.000Z",
   "applicationStart": "2027-01-28T21:00:00.000Z",
   "applicationEnd": "2027-02-03T20:59:00.000Z",
   "resultDate": "2027-03-22T21:00:00.000Z",
   "shortName": "DGUY"
  },
  {
   "id": "2027-yokdil-1-20270228",
   "name": "2027-YÖKDİL/1",
   "date": "2027-02-28T07:15:00.000Z",
   "applicationStart": "2027-01-11T21:00:00.000Z",
   "applicationEnd": "2027-01-20T20:59:00.000Z",
   "resultDate": "2027-03-25T21:00:00.000Z",
   "shortName": "YÖKDİL"
  },
  {
   "id": "2027-msu-20270320",
   "name": "2027-MSÜ",
   "date": "2027-03-20T07:15:00.000Z",
   "applicationStart": "2027-01-12T21:00:00.000Z",
   "applicationEnd": "2027-02-10T20:59:00.000Z",
   "resultDate": "2027-04-14T21:00:00.000Z",
   "shortName": "MSÜ"
  },
  {
   "id": "2027-tus-1-donem-20270327",
   "name": "2027-TUS 1. Dönem",
   "date": "2027-03-27T07:15:00.000Z",
   "applicationStart": "2027-02-01T21:00:00.000Z",
   "applicationEnd": "2027-02-10T20:59:00.000Z",
   "resultDate": "2027-04-21T21:00:00.000Z",
   "shortName": "TUS"
  },
  {
   "id": "2027-sts-tip-doktorlugu-1-donem-20270327",
   "name": "2027-STS Tıp Doktorluğu 1. Dönem",
   "date": "2027-03-27T07:15:00.000Z",
   "applicationStart": "2027-02-01T21:00:00.000Z",
   "applicationEnd": "2027-02-10T20:59:00.000Z",
   "resultDate": "2027-04-21T21:00:00.000Z",
   "shortName": "STS Tıp"
  },
  {
   "id": "2027-yds-1-20270328",
   "name": "2027-YDS/1",
   "date": "2027-03-28T07:15:00.000Z",
   "applicationStart": "2027-02-02T21:00:00.000Z",
   "applicationEnd": "2027-02-11T20:59:00.000Z",
   "resultDate": "2027-04-20T21:00:00.000Z",
   "shortName": "YDS"
  },
  {
   "id": "e-tep-2027-2-ingilizce-20270403",
   "name": "e-TEP 2027/2 İngilizce",
   "date": "2027-04-03T07:15:00.000Z",
   "applicationStart": "2027-03-02T21:00:00.000Z",
   "applicationEnd": "2027-03-17T20:59:00.000Z",
   "resultDate": "2027-04-29T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "2027-dib-mbsts-20270404",
   "name": "2027-DİB-MBSTS",
   "date": "2027-04-04T07:15:00.000Z",
   "applicationStart": "2027-02-08T21:00:00.000Z",
   "applicationEnd": "2027-02-17T20:59:00.000Z",
   "resultDate": "2027-04-20T21:00:00.000Z",
   "shortName": "DİB-MBSTS"
  },
  {
   "id": "2027-tr-yos-1-20270411",
   "name": "2027-TR-YÖS/1",
   "date": "2027-04-11T07:15:00.000Z",
   "applicationStart": "2027-01-13T21:00:00.000Z",
   "applicationEnd": "2027-02-03T20:59:00.000Z",
   "resultDate": "2027-05-05T21:00:00.000Z",
   "shortName": "TR-YÖS"
  },
  {
   "id": "e-yds-2027-3-ispanyolca-italyanca-20270417",
   "name": "e-YDS 2027/3 İspanyolca/İtalyanca",
   "date": "2027-04-17T07:15:00.000Z",
   "applicationStart": "2027-02-03T21:00:00.000Z",
   "applicationEnd": "2027-04-08T20:59:00.000Z",
   "resultDate": "2027-04-16T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2027-ales-1-20270418",
   "name": "2027-ALES/1",
   "date": "2027-04-18T07:15:00.000Z",
   "applicationStart": "2027-02-23T21:00:00.000Z",
   "applicationEnd": "2027-03-04T20:59:00.000Z",
   "resultDate": "2027-05-06T21:00:00.000Z",
   "shortName": "ALES"
  },
  {
   "id": "e-yds-2027-4-ingilizce-20270424",
   "name": "e-YDS 2027/4 İngilizce",
   "date": "2027-04-24T07:15:00.000Z",
   "applicationStart": "2027-04-06T21:00:00.000Z",
   "applicationEnd": "2027-04-14T20:59:00.000Z",
   "resultDate": "2027-04-23T21:00:00.000Z",
   "shortName": "e-YDS "
  },
  {
   "id": "2027-hmgs-1-20270425",
   "name": "2027-HMGS/1",
   "date": "2027-04-25T07:15:00.000Z",
   "applicationStart": "2027-03-04T21:00:00.000Z",
   "applicationEnd": "2027-03-17T20:59:00.000Z",
   "resultDate": "2027-05-13T21:00:00.000Z",
   "shortName": "HMGS"
  },
  {
   "id": "e-yds-2027-5-farsca-yunanca-bulgarca-20270502",
   "name": "e-YDS 2027/5 Farsça/Yunanca/Bulgarca",
   "date": "2027-05-02T07:15:00.000Z",
   "applicationStart": "2027-02-03T21:00:00.000Z",
   "applicationEnd": "2027-04-21T20:59:00.000Z",
   "resultDate": "2027-05-01T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2027-ydus-20270502",
   "name": "2027-YDUS",
   "date": "2027-05-02T07:15:00.000Z",
   "applicationStart": "2027-03-16T21:00:00.000Z",
   "applicationEnd": "2027-03-25T20:59:00.000Z",
   "resultDate": "2027-06-03T21:00:00.000Z",
   "shortName": "YDUS"
  },
  {
   "id": "2027-meb-ags-20270508",
   "name": "2027-MEB-AGS",
   "date": "2027-05-08T07:15:00.000Z",
   "applicationStart": "2027-03-18T21:00:00.000Z",
   "applicationEnd": "2027-03-29T20:59:00.000Z",
   "resultDate": "2027-06-10T21:00:00.000Z",
   "shortName": "MEB-AGS"
  },
  {
   "id": "2027-meb-ags-oabt-20270509",
   "name": "2027-MEB-AGS-ÖABT",
   "date": "2027-05-09T07:15:00.000Z",
   "applicationStart": "2027-03-18T21:00:00.000Z",
   "applicationEnd": "2027-03-29T20:59:00.000Z",
   "resultDate": "2027-06-10T21:00:00.000Z",
   "shortName": "MEB-AGS-ÖABT"
  },
  {
   "id": "e-yokdil-2027-1-ingilizce-sosyal-bilimler-20270529",
   "name": "e-YÖKDİL 2027/1 İngilizce-Sosyal Bilimler",
   "date": "2027-05-29T07:15:00.000Z",
   "applicationStart": "2027-05-03T21:00:00.000Z",
   "applicationEnd": "2027-05-12T20:59:00.000Z",
   "resultDate": "2027-05-28T21:00:00.000Z",
   "shortName": "e-YÖKDİL"
  },
  {
   "id": "e-yokdil-2027-2-ingilizce-saglik-bilimleri-20270530",
   "name": "e-YÖKDİL 2027/2 İngilizce-Sağlık Bilimleri",
   "date": "2027-05-30T07:15:00.000Z",
   "applicationStart": "2027-05-03T21:00:00.000Z",
   "applicationEnd": "2027-05-12T20:59:00.000Z",
   "resultDate": "2027-05-29T21:00:00.000Z",
   "shortName": "e-YÖKDİL"
  },
  {
   "id": "e-yokdil-2027-3-ingilizce-fen-bilimleri-20270605",
   "name": "e-YÖKDİL 2027/3 İngilizce-Fen Bilimleri",
   "date": "2027-06-05T07:15:00.000Z",
   "applicationStart": "2027-05-03T21:00:00.000Z",
   "applicationEnd": "2027-05-27T20:59:00.000Z",
   "resultDate": "2027-06-04T21:00:00.000Z",
   "shortName": "e-YÖKDİL"
  },
  {
   "id": "2027-sts-ogretmenlik-20270612",
   "name": "2027-STS Öğretmenlik",
   "date": "2027-06-12T07:15:00.000Z",
   "applicationStart": "2027-04-27T21:00:00.000Z",
   "applicationEnd": "2027-05-05T20:59:00.000Z",
   "resultDate": "2027-06-24T21:00:00.000Z",
   "shortName": "STS Öğretmenlik"
  },
  {
   "id": "2027-yks-1-oturum-tyt--20270619",
   "name": "2027-YKS 1. Oturum (TYT)",
   "date": "2027-06-19T07:15:00.000Z",
   "applicationStart": "2027-02-03T21:00:00.000Z",
   "applicationEnd": "2027-03-02T20:59:00.000Z",
   "resultDate": "2027-07-20T21:00:00.000Z",
   "shortName": "YKS"
  },
  {
   "id": "2027-yks-2-oturum-ayt--20270620",
   "name": "2027-YKS 2. Oturum (AYT)",
   "date": "2027-06-20T07:15:00.000Z",
   "applicationStart": "2027-02-03T21:00:00.000Z",
   "applicationEnd": "2027-03-02T20:59:00.000Z",
   "resultDate": "2027-07-20T21:00:00.000Z",
   "shortName": "YKS"
  },
  {
   "id": "2027-yks-3-oturum-ydt--20270620",
   "name": "2027-YKS 3. Oturum (YDT)",
   "date": "2027-06-20T07:15:00.000Z",
   "applicationStart": "2027-02-03T21:00:00.000Z",
   "applicationEnd": "2027-03-02T20:59:00.000Z",
   "resultDate": "2027-07-20T21:00:00.000Z",
   "shortName": "YKS"
  },
  {
   "id": "e-yds-2027-6-ingilizce-20270626",
   "name": "e-YDS 2027/6 İngilizce",
   "date": "2027-06-26T07:15:00.000Z",
   "applicationStart": "2027-06-08T21:00:00.000Z",
   "applicationEnd": "2027-06-17T20:59:00.000Z",
   "resultDate": "2027-06-25T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-yds-2027-7-arapca-rusca-20270703",
   "name": "e-YDS 2027/7 Arapça/Rusça",
   "date": "2027-07-03T07:15:00.000Z",
   "applicationStart": "2027-06-14T21:00:00.000Z",
   "applicationEnd": "2027-06-24T20:59:00.000Z",
   "resultDate": "2027-07-02T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-yds-2027-8-almanca-fransizca-20270704",
   "name": "e-YDS 2027/8 Almanca/Fransızca",
   "date": "2027-07-04T07:15:00.000Z",
   "applicationStart": "2027-06-14T21:00:00.000Z",
   "applicationEnd": "2027-06-24T20:59:00.000Z",
   "resultDate": "2027-07-03T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "e-ydts-2027-1-turkce-20270710",
   "name": "e-YDTS 2027/1 Türkçe",
   "date": "2027-07-10T07:15:00.000Z",
   "applicationStart": "2027-06-08T21:00:00.000Z",
   "applicationEnd": "2027-06-23T20:59:00.000Z",
   "resultDate": "2027-08-09T21:00:00.000Z",
   "shortName": "e-YDTS "
  },
  {
   "id": "2027-ales-2-20270711",
   "name": "2027-ALES/2",
   "date": "2027-07-11T07:15:00.000Z",
   "applicationStart": "2027-05-24T21:00:00.000Z",
   "applicationEnd": "2027-06-02T20:59:00.000Z",
   "resultDate": "2027-07-29T21:00:00.000Z",
   "shortName": "ALES"
  },
  {
   "id": "e-tep-2027-3-ingilizce-20270717",
   "name": "e-TEP 2027/3 İngilizce",
   "date": "2027-07-17T07:15:00.000Z",
   "applicationStart": "2027-06-15T21:00:00.000Z",
   "applicationEnd": "2027-06-30T20:59:00.000Z",
   "resultDate": "2027-08-16T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "2027-dgs-20270718",
   "name": "2027-DGS",
   "date": "2027-07-18T07:15:00.000Z",
   "applicationStart": "2027-05-25T21:00:00.000Z",
   "applicationEnd": "2027-06-03T20:59:00.000Z",
   "resultDate": "2027-08-11T21:00:00.000Z",
   "shortName": "DGS"
  },
  {
   "id": "2027-ozyes-20270721",
   "name": "2027-ÖZYES",
   "date": "2027-07-21T07:15:00.000Z",
   "applicationStart": "2027-05-31T21:00:00.000Z",
   "applicationEnd": "2027-06-10T20:59:00.000Z",
   "resultDate": "2027-08-17T21:00:00.000Z",
   "note": "21.7.2027 – 24.7.2027 tarihleri arasında",
   "shortName": "ÖZYES"
  },
  {
   "id": "2027-yokdil-2-20270725",
   "name": "2027-YÖKDİL/2",
   "date": "2027-07-25T07:15:00.000Z",
   "applicationStart": "2027-06-07T21:00:00.000Z",
   "applicationEnd": "2027-06-16T20:59:00.000Z",
   "resultDate": "2027-08-12T21:00:00.000Z",
   "shortName": "YÖKDİL"
  },
  {
   "id": "e-yds-2027-9-ingilizce-20270821",
   "name": "e-YDS 2027/9 İngilizce",
   "date": "2027-08-21T07:15:00.000Z",
   "applicationStart": "2027-08-03T21:00:00.000Z",
   "applicationEnd": "2027-08-12T20:59:00.000Z",
   "resultDate": "2027-08-20T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2027-tus-2-donem-20270822",
   "name": "2027-TUS 2. Dönem",
   "date": "2027-08-22T07:15:00.000Z",
   "applicationStart": "2027-07-04T21:00:00.000Z",
   "applicationEnd": "2027-07-13T20:59:00.000Z",
   "resultDate": "2027-09-15T21:00:00.000Z",
   "shortName": "TUS"
  },
  {
   "id": "2027-sts-tip-doktorlugu-2-donem-20270822",
   "name": "2027-STS Tıp Doktorluğu 2. Dönem",
   "date": "2027-08-22T07:15:00.000Z",
   "applicationStart": "2027-07-04T21:00:00.000Z",
   "applicationEnd": "2027-07-13T20:59:00.000Z",
   "resultDate": "2027-09-15T21:00:00.000Z",
   "shortName": "STS Tıp"
  },
  {
   "id": "2027-kpss-a-grubu-genel-yetenek-genel-kultur--20270912",
   "name": "2027-KPSS A Grubu (Genel Yetenek-Genel Kültür)",
   "date": "2027-09-12T07:15:00.000Z",
   "applicationStart": "2027-07-07T21:00:00.000Z",
   "applicationEnd": "2027-07-19T20:59:00.000Z",
   "resultDate": "2027-10-12T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "e-ydts-2027-2-turkce-20270918",
   "name": "e-YDTS 2027/2 Türkçe",
   "date": "2027-09-18T07:15:00.000Z",
   "applicationStart": "2027-08-17T21:00:00.000Z",
   "applicationEnd": "2027-09-01T20:59:00.000Z",
   "resultDate": "2027-10-14T21:00:00.000Z",
   "shortName": "e-YDTS"
  },
  {
   "id": "2027-kpss-a-grubu-alan-bilgisi-1-gun-20270918",
   "name": "2027-KPSS A Grubu (Alan Bilgisi) 1. gün",
   "date": "2027-09-18T07:15:00.000Z",
   "applicationStart": "2027-07-07T21:00:00.000Z",
   "applicationEnd": "2027-07-19T20:59:00.000Z",
   "resultDate": "2027-10-12T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "2027-kpss-a-grubu-alan-bilgisi-2-gun-20270919",
   "name": "2027-KPSS A Grubu (Alan Bilgisi) 2. gün",
   "date": "2027-09-19T07:15:00.000Z",
   "applicationStart": "2027-07-07T21:00:00.000Z",
   "applicationEnd": "2027-07-19T20:59:00.000Z",
   "resultDate": "2027-10-12T21:00:00.000Z",
   "shortName": "KPSS"
  },
  {
   "id": "e-yds-2027-10-ingilizce-20270925",
   "name": "e-YDS 2027/10 İngilizce",
   "date": "2027-09-25T07:15:00.000Z",
   "applicationStart": "2027-09-07T21:00:00.000Z",
   "applicationEnd": "2027-09-16T20:59:00.000Z",
   "resultDate": "2027-09-24T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2027-hmgs-2-20270926",
   "name": "2027-HMGS/2",
   "date": "2027-09-26T07:15:00.000Z",
   "applicationStart": "2027-08-09T21:00:00.000Z",
   "applicationEnd": "2027-08-18T20:59:00.000Z",
   "resultDate": "2027-10-19T21:00:00.000Z",
   "shortName": "HMGS"
  },
  {
   "id": "2027-iyos-20270926",
   "name": "2027-İYÖS",
   "date": "2027-09-26T07:15:00.000Z",
   "applicationStart": "2027-08-09T21:00:00.000Z",
   "applicationEnd": "2027-08-18T20:59:00.000Z",
   "resultDate": "2027-10-19T21:00:00.000Z",
   "shortName": "İYÖS"
  },
  {
   "id": "2027-tr-yos-2-20271010",
   "name": "2027-TR-YÖS/2",
   "date": "2027-10-10T07:15:00.000Z",
   "applicationStart": "2027-07-06T21:00:00.000Z",
   "applicationEnd": "2027-08-02T20:59:00.000Z",
   "resultDate": "2027-11-03T21:00:00.000Z",
   "shortName": "TR-YÖS"
  },
  {
   "id": "e-yds-2027-11-farsca-ingilizce-20271016",
   "name": "e-YDS 2027/11 Farsça/İngilizce",
   "date": "2027-10-16T07:15:00.000Z",
   "applicationStart": "2027-09-28T21:00:00.000Z",
   "applicationEnd": "2027-10-07T20:59:00.000Z",
   "resultDate": "2027-10-15T21:00:00.000Z",
   "shortName": "e-YDS"
  },
  {
   "id": "2027-bkubts-20271017",
   "name": "2027-BKUBTS",
   "date": "2027-10-17T07:15:00.000Z",
   "applicationStart": "2027-08-31T21:00:00.000Z",
   "applicationEnd": "2027-09-09T20:59:00.000Z",
   "resultDate": "2027-11-09T21:00:00.000Z",
   "shortName": "BKUBTS"
  },
  {
   "id": "2027-dus-20271024",
   "name": "2027-DUS",
   "date": "2027-10-24T07:15:00.000Z",
   "applicationStart": "2027-09-06T21:00:00.000Z",
   "applicationEnd": "2027-09-15T20:59:00.000Z",
   "resultDate": "2027-11-17T21:00:00.000Z",
   "shortName": "DUS"
  },
  {
   "id": "2027-sts-dis-hekimligi-20271024",
   "name": "2027-STS Diş Hekimliği",
   "date": "2027-10-24T07:15:00.000Z",
   "applicationStart": "2027-09-06T21:00:00.000Z",
   "applicationEnd": "2027-09-15T20:59:00.000Z",
   "resultDate": "2027-11-17T21:00:00.000Z",
   "shortName": "STS Diş Hekimliği"
  },
  {
   "id": "2027-eus-20271106",
   "name": "2027-EUS",
   "date": "2027-11-06T07:15:00.000Z",
   "applicationStart": "2027-09-21T21:00:00.000Z",
   "applicationEnd": "2027-09-30T20:59:00.000Z",
   "resultDate": "2027-11-24T21:00:00.000Z",
   "shortName": "EUS"
  },
  {
   "id": "2027-sts-eczacilik-20271106",
   "name": "2027-STS Eczacılık",
   "date": "2027-11-06T07:15:00.000Z",
   "applicationStart": "2027-09-21T21:00:00.000Z",
   "applicationEnd": "2027-09-30T20:59:00.000Z",
   "resultDate": "2027-11-24T21:00:00.000Z",
   "shortName": "STS Eczacılık"
  },
  {
   "id": "e-tep-2027-4-ingilizce-20271113",
   "name": "e-TEP 2027/4 İngilizce",
   "date": "2027-11-13T07:15:00.000Z",
   "applicationStart": "2027-10-12T21:00:00.000Z",
   "applicationEnd": "2027-10-27T20:59:00.000Z",
   "resultDate": "2027-12-09T21:00:00.000Z",
   "shortName": "e-TEP"
  },
  {
   "id": "2027-yds-2-20271121",
   "name": "2027-YDS/2",
   "date": "2027-11-21T07:15:00.000Z",
   "applicationStart": "2027-10-04T21:00:00.000Z",
   "applicationEnd": "2027-10-13T20:59:00.000Z",
   "resultDate": "2027-12-09T21:00:00.000Z",
   "shortName": "YDS"
  },
  {
   "id": "2027-ales-3-20271128",
   "name": "2027-ALES/3",
   "date": "2027-11-28T07:15:00.000Z",
   "applicationStart": "2027-10-11T21:00:00.000Z",
   "applicationEnd": "2027-10-20T20:59:00.000Z",
   "resultDate": "2027-12-16T21:00:00.000Z",
   "shortName": "ALES"
  },
  {
   "id": "e-yds-2027-12-ingilizce-20271218",
   "name": "e-YDS 2027/12 İngilizce",
   "date": "2027-12-18T10:45:00.000Z",
   "applicationStart": "2027-12-01T11:00:00.000Z",
   "applicationEnd": "2027-12-09T20:59:00.000Z",
   "resultDate": "2027-12-17T21:00:00.000Z",
   "shortName": "e-YDS"
  }
 ]
};

{
/* ================= Yardımcılar ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const store = {
  get(k, d) { try { const v = localStorage.getItem('sinavsayaci_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sinavsayaci_' + k, JSON.stringify(v)); } catch {} }
};
const TZ = 'Europe/Istanbul';
const fLong = new Intl.DateTimeFormat('tr-TR', {timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric', weekday: 'long'});
const fTime = new Intl.DateTimeFormat('tr-TR', {timeZone: TZ, hour: '2-digit', minute: '2-digit'});
const fShort = new Intl.DateTimeFormat('tr-TR', {timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric'});
const fDay = new Intl.DateTimeFormat('tr-TR', {weekday: 'short'});
const nf = new Intl.NumberFormat('tr-TR');
const pad = n => String(n).padStart(2, '0');
const DAY = 864e5;

/* Türkçe karakterleri ve tire/boşlukları sadeleştirir: "MEB-AGS" → "meb ags", "ÖABT" → "oabt" */
const norm = s => String(s).toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, ' ').trim();

let toastTimer = null;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 3400);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('Kopyalandı: ' + text); }
  catch { toast(text); }
}

/* ================= Sosyal medya ================= */
const SOCIAL = [
  {cls: 'x-tw', icon: 'fa-brands fa-x-twitter', name: 'X (Twitter)', handle: '@pekistir', url: 'https://x.com/pekistir'},
  {cls: 'ig', icon: 'fa-brands fa-instagram', name: 'Instagram', handle: '@pekistirags', url: 'https://www.instagram.com/pekistirags'},
  {cls: 'th', icon: 'fa-brands fa-threads', name: 'Threads', handle: '@pekistirags', url: 'https://www.threads.net/@pekistirags'},
  {cls: 'tg', icon: 'fa-brands fa-telegram', name: 'Telegram', handle: '@pekistirags', url: 'https://t.me/pekistirags'}
];
$('#social').innerHTML = SOCIAL.map(s => `<a class="soc" href="${s.url}" target="_blank" rel="noopener"><span class="ic ${s.cls}"><i class="${s.icon}"></i></span><span><strong>${s.name}</strong><small>${s.handle}</small></span><i class="fa-solid fa-arrow-up-right-from-square go"></i></a>`).join('');
$('#footLinks').innerHTML = SOCIAL.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name} ${s.handle}" title="${s.name}"><i class="${s.icon}"></i></a>`).join('');

/* ================= Açılır paneller ================= */
const scrim = $('#scrim');
function closePanelEl(x) {
  if (x.hidden || x.classList.contains('out')) return;
  x.classList.add('out');
  setTimeout(() => { x.hidden = true; x.classList.remove('out'); }, 200);
}
function togglePanel(id, force) {
  const p = document.getElementById(id);
  const isOpen = !p.hidden && !p.classList.contains('out');
  const open = force ?? !isOpen;
  $$('.panel-drop').forEach(x => { if (x !== p) closePanelEl(x); });
  if (open) { p.classList.remove('out'); p.hidden = false; } else closePanelEl(p);
  if (open) { scrim.classList.remove('out'); scrim.hidden = false; }
  else if (!scrim.hidden) { scrim.classList.add('out'); setTimeout(() => { if (scrim.classList.contains('out')) { scrim.hidden = true; scrim.classList.remove('out'); } }, 200); }
  $$('[data-panel]').forEach(b => b.setAttribute('aria-expanded', b.dataset.panel === id ? String(open) : 'false'));
}
scrim.addEventListener('click', () => $$('.panel-drop').forEach(p => { if (!p.hidden) togglePanel(p.id, false); }));
$$('[data-panel]').forEach(b => b.addEventListener('click', () => togglePanel(b.dataset.panel)));
$$('.panel-drop [data-close]').forEach(b => b.addEventListener('click', () => togglePanel(b.closest('.panel-drop').id, false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.panel-drop').forEach(p => { if (!p.hidden) togglePanel(p.id, false); }); });

/* ================= Tema ================= */
const PALETTE = [['Çivit', '#4f4fd0'], ['Okyanus', '#0b6fa8'], ['Zümrüt', '#0e8a5f'], ['Mercan', '#d8452f'], ['Gül', '#c2185b'], ['Kehribar', '#c26a06'], ['Gece', '#2b3a55']];
const theme = Object.assign({acc: '#4f4fd0', mode: 'auto'}, store.get('theme', {}));
function applyTheme() {
  const r = document.documentElement;
  r.style.setProperty('--acc', theme.acc);
  r.classList.toggle('m-light', theme.mode === 'light');
  r.classList.toggle('m-dark', theme.mode === 'dark');
  $('#swatches').innerHTML = PALETTE.map(([n, c]) => `<button type="button" data-acc="${c}" aria-pressed="${c === theme.acc}" title="${n}" aria-label="${n}" style="background:${c}"><i class="fa-solid fa-check"></i></button>`).join('');
  $$('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === theme.mode));
  $('meta[name=theme-color]').content = theme.acc;
}
$('#swatches').addEventListener('click', e => { const b = e.target.closest('[data-acc]'); if (b) { theme.acc = b.dataset.acc; store.set('theme', theme); applyTheme(); } });
$('#modes').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { theme.mode = b.dataset.v; store.set('theme', theme); applyTheme(); } });
applyTheme();

/* ================= Sınav verisi ================= */
/* Kategori: kısa ad, tonu (renk açısı), simge. Tüm renkler aynı açıklık ve doygunlukta, yalnızca ton değişir. */
const CAT = {
  'YKS':     {h: 275, i: 'fa-graduation-cap'},
  'KPSS':    {h: 160, i: 'fa-briefcase'},
  'MEB':     {h: 320, i: 'fa-chalkboard-user'},
  'ALES':    {h: 60,  i: 'fa-flask'},
  'YDS':     {h: 225, i: 'fa-language'},
  'DGS':     {h: 15,  i: 'fa-stairs'},
  'MSÜ':     {h: 130, i: 'fa-shield-halved'},
  'TUS/DUS': {h: 25,  i: 'fa-stethoscope'},
  'Diğer':   {h: 250, i: 'fa-building-columns', gray: true},
  'Benim':   {h: 40,  i: 'fa-star'}
};
const CATS = ['YKS', 'KPSS', 'MEB', 'ALES', 'YDS', 'DGS', 'MSÜ', 'TUS/DUS', 'Diğer'];
function category(e) {
  if (e.user) return 'Benim';
  const n = ((e.shortName || '') + ' ' + e.name).toLocaleUpperCase('tr-TR');
  if (n.includes('YKS')) return 'YKS';
  if (n.includes('KPSS')) return 'KPSS';
  if (n.includes('MEB')) return 'MEB';
  if (n.includes('ALES')) return 'ALES';
  if (n.includes('YDS') || n.includes('YÖKDİL')) return 'YDS';
  if (n.includes('DGS')) return 'DGS';
  if (n.includes('MSÜ')) return 'MSÜ';
  if (/\b(TUS|DUS|YDUS|EUS|STS)\b/.test(n)) return 'TUS/DUS';
  return 'Diğer';
}
const isPopular = e => e.user || (!['Diğer', 'TUS/DUS'].includes(e.cat) && !e.name.startsWith('e-'));

const raw = SINAV_VERISI;
const toDate = v => v ? new Date(v) : null;
const official = raw.exams.map(e => ({...e, date: toDate(e.date), aS: toDate(e.applicationStart), aE: toDate(e.applicationEnd), res: toDate(e.resultDate)}));
official.forEach(e => { e.cat = category(e); e.key = norm(`${e.name} ${e.shortName || ''} ${e.cat}`); });
$('#genDate').textContent = fShort.format(new Date(raw.generatedAt));

let userExams = store.get('user', []);
let pinned = store.get('pinned', null);
let filter = 'Popüler', query = '', shown = 24;

function all() {
  const mine = userExams.map(u => ({...u, user: true, date: new Date(u.date), cat: 'Benim', key: norm(u.name + ' benim')}));
  return [...official, ...mine].sort((a, b) => a.date - b.date);
}
const upcoming = () => all().filter(e => e.date - Date.now() > -6 * 3600e3);
function target() {
  const up = upcoming();
  return up.find(e => e.id === pinned) || up.find(e => e.cat === 'YKS') || up[0];
}
function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
}
const whenText = e => fLong.format(e.date) + ', ' + fTime.format(e.date);
const daysLeft = e => Math.max(0, Math.floor((e.date - Date.now()) / DAY));
const shareText = e => `${e.name} sınavına ${daysLeft(e)} gün kaldı! (${fLong.format(e.date)})`;
const cdHTML = e => `<div class="cd" data-t="${e.date.getTime()}"><div><b>0</b><span>gün</span></div><div><b>00</b><span>saat</span></div><div><b>00</b><span>dakika</span></div><div><b>00</b><span>saniye</span></div></div>`;
function appStatus(e, now = Date.now()) {
  if (!e.aS || !e.aE) return null;
  if (now < e.aS) return {hot: false, icon: 'fa-bullhorn', text: `Başvurular ${Math.ceil((e.aS - now) / DAY)} gün sonra başlıyor (${fShort.format(e.aS)})`};
  if (now < e.aE) return {hot: true, icon: 'fa-bell', text: `Başvurular açık! Son ${Math.ceil((e.aE - now) / DAY)} gün`};
  return {hot: false, icon: 'fa-circle-check', text: 'Başvuru dönemi sona erdi'};
}

/* ================= Her saniye güncellenen sayaçlar ================= */
function tick() {
  const now = Date.now();
  $$('.cd[data-t]').forEach(el => {
    const p = parts(+el.dataset.t - now), bs = el.querySelectorAll('b');
    bs[0].textContent = nf.format(p[0]);
    for (let i = 1; i < 4; i++) bs[i].textContent = pad(p[i]);
  });
  $$('.dl[data-d]').forEach(el => {
    const left = +el.dataset.d - now, [dd, h, m, s] = parts(left);
    el.children[0].textContent = left <= 0 ? '✓' : dd >= 1 ? nf.format(dd) : `${pad(h)}:${pad(m)}:${pad(s)}`;
    el.children[1].textContent = left <= 0 ? 'bugün' : dd >= 1 ? 'gün' : 'kaldı';
  });
  const t = target();
  if (t) {
    const p = Math.min(1, Math.max(0, 1 - (t.date - now) / (365 * DAY)));
    $('#heroBar').style.width = (p * 100).toFixed(2) + '%';
    $('#heroProg').textContent = `Hazırlık yılı: %${(p * 100).toFixed(1).replace('.', ',')} tamamlandı`;
  }
}

/* ================= Sayaç bandı ================= */
function renderHero() {
  const t = target();
  if (!t) { $('#heroName').textContent = 'Yaklaşan sınav yok'; return; }
  $('#heroName').textContent = t.name;
  $('#heroWhen').textContent = whenText(t);
  $('#heroCat').textContent = t.cat === 'Benim' ? '· kendi sınavın' : '· ' + t.cat;
  $('#heroCd').dataset.t = t.date.getTime();
  const left = Math.max(0, t.date - Date.now());
  let sat = 0;
  for (let d = new Date(); d < t.date; d = new Date(d.getTime() + DAY)) if (d.getDay() === 6) sat++;
  const st = appStatus(t);
  $('#heroFacts').innerHTML = `<div><b>${nf.format(Math.floor(left / DAY / 7))}</b><small>hafta</small></div><div><b>${nf.format(sat)}</b><small>hafta sonu</small></div>` +
    (st ? `<div class="wide${st.hot ? ' hot' : ''}"><i class="fa-solid ${st.icon}"></i>${esc(st.text)}</div>` : '');
  const up = upcoming().filter(isPopular);
  if (!up.includes(t)) up.unshift(t);
  $('#pick').innerHTML = up.map(e => `<option value="${esc(e.id)}"${e.id === t.id ? ' selected' : ''}>${esc(e.name)} · ${esc(fShort.format(e.date))}</option>`).join('');
}

/* ================= Liste, filtre ve arama ================= */
function renderChips() {
  const up = upcoming();
  const cats = ['Popüler', 'Tümü', ...(userExams.length ? ['Benim'] : []), ...CATS.filter(c => up.some(e => e.cat === c))];
  if (!cats.includes(filter)) filter = 'Popüler';
  const searching = !!norm(query);
  $('#chips').innerHTML = cats.map(c => {
    const icon = c === 'Popüler' ? 'fa-fire' : c === 'Tümü' ? 'fa-layer-group' : CAT[c].i;
    const hue = CAT[c] && !CAT[c].gray ? `style="--c:light-dark(oklch(.55 .15 ${CAT[c].h}),oklch(.78 .12 ${CAT[c].h}))"` : '';
    return `<button class="chip" type="button" data-c="${esc(c)}" aria-pressed="${!searching && c === filter}" ${hue}><i class="fa-solid ${icon}"></i>${c === 'Benim' ? 'Benim sınavlarım' : esc(c)}</button>`;
  }).join('');
}
function highlight(name, words) {
  let html = esc(name);
  if (!words.length) return html;
  /* Vurgulama: harf eşlemesini sadeleştirilmiş metin üzerinden yap */
  const chars = [...name], plain = chars.map(ch => norm(ch) || ' ');
  const mark = new Array(chars.length).fill(false);
  const flat = plain.join('');
  for (const w of words) {
    let i = flat.indexOf(w);
    while (i >= 0) { for (let k = i; k < i + w.length && k < mark.length; k++) mark[k] = true; i = flat.indexOf(w, i + 1); }
  }
  html = '';
  chars.forEach((ch, i) => {
    const open = mark[i] && !mark[i - 1], close = mark[i] && !mark[i + 1];
    html += (open ? '<mark>' : '') + esc(ch) + (close ? '</mark>' : '');
  });
  return html;
}
function renderList() {
  const q = norm(query);
  const words = q ? q.split(' ') : [];
  let list = upcoming();
  if (q) {
    /* Arama her zaman TÜM sınavlarda yapılır; kelimelerin hepsi geçmeli */
    const qJoined = q.replace(/ /g, '');
    list = list.filter(e => words.every(w => e.key.includes(w)) || e.key.replace(/ /g, '').includes(qJoined));
  } else if (filter === 'Popüler') list = list.filter(isPopular);
  else if (filter !== 'Tümü') list = list.filter(e => e.cat === filter);

  const tId = target()?.id;
  $('#list').innerHTML = list.length ? list.slice(0, shown).map(e => {
    const c = CAT[e.cat];
    return `<button class="ex${c.gray ? ' gray' : ''}" type="button" data-id="${esc(e.id)}" style="--h:${c.h}">
      <span class="av"><i class="fa-solid ${c.i}"></i></span>
      <span><strong>${highlight(e.name, words)}${e.id === tId ? '<i class="fa-solid fa-thumbtack" title="Hedef sınav"></i>' : ''}</strong><small>${esc(fLong.format(e.date))}</small></span>
      <span class="dl" data-d="${e.date.getTime()}"><b></b><small></small></span></button>`;
  }).join('') : `<div class="empty"><i class="fa-solid fa-magnifying-glass"></i>${q ? `“${esc(query)}” için yaklaşan sınav bulunamadı.<br>Farklı yazmayı deneyin: “AGS”, “KPSS”, “YDS”.` : 'Bu filtrede yaklaşan sınav yok.'}</div>`;

  $('#moreBtn').hidden = list.length <= shown;
  $('#moreBtn').innerHTML = `<i class="fa-solid fa-chevron-down"></i>Daha fazla göster (${list.length - shown})`;
  const hint = $('#searchHint');
  hint.hidden = !q;
  if (q) hint.innerHTML = `Tüm sınavlarda arandı: <b>${list.length}</b> sonuç. <button type="button" id="hintClear">Aramayı temizle</button>`;
  $('#qClear').hidden = !query;
  $('#srcLine').textContent = `${nf.format(upcoming().length)} yaklaşan sınav · kaynak: ÖSYM sınav takvimi`;
  tick();
}
function renderAll() { renderHero(); renderChips(); renderList(); tick(); }

$('#chips').addEventListener('click', e => {
  const b = e.target.closest('[data-c]'); if (!b) return;
  filter = b.dataset.c; shown = 24;
  if (query) { query = ''; $('#q').value = ''; }
  renderChips(); renderList();
});
$('#q').addEventListener('input', e => { query = e.target.value; shown = 24; renderChips(); renderList(); });
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
function clearSearch() { query = ''; $('#q').value = ''; renderChips(); renderList(); $('#q').focus(); }
$('#qClear').addEventListener('click', clearSearch);
$('#searchHint').addEventListener('click', e => { if (e.target.id === 'hintClear') clearSearch(); });
$('#list').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) openDetail(b.dataset.id); });
$('#moreBtn').addEventListener('click', () => { shown += 24; renderList(); });
$('#pick').addEventListener('change', e => { pinned = e.target.value; store.set('pinned', pinned); renderAll(); toast('Hedef sınav değiştirildi'); });
$('#heroOpen').addEventListener('click', () => { const t = target(); if (t) openDetail(t.id); });
$('#heroCopy').addEventListener('click', () => { const t = target(); if (t) copyText(shareText(t)); });
$('#heroNotif').addEventListener('click', () => { togglePanel('notifPanel', true); window.scrollTo({top: 0, behavior: 'smooth'}); });

/* ================= Sınav detayı ================= */
const dlg = $('#dlg');
function openDetail(id) {
  const e = all().find(x => x.id === id);
  if (!e) return;
  const now = Date.now(), left = Math.max(0, e.date - now), c = CAT[e.cat];
  let sat = 0;
  for (let d = new Date(); d < e.date; d = new Date(d.getTime() + DAY)) if (d.getDay() === 6) sat++;
  const days = Math.floor(left / DAY);
  const steps = [['Başvuru başlangıcı', e.aS], ['Başvuru bitişi', e.aE], ['Sınav günü', e.date], ['Sonuç açıklama', e.res]].filter(s => s[1]);
  const st = appStatus(e);
  const isT = e.id === target()?.id;
  dlg.innerHTML = `<div class="dh${c.gray ? ' gray' : ''}" style="--h:${c.h}">
    <button class="x" type="button" data-act="close" aria-label="Kapat"><i class="fa-solid fa-xmark"></i></button>
    <h3 id="dName">${esc(e.name)}</h3><p><i class="fa-regular fa-calendar"></i> ${esc(whenText(e))}</p>${cdHTML(e)}</div>
  <div class="db">
    <div class="fg">
      <div><i class="fa-solid fa-hourglass-half"></i><b>${nf.format(Math.floor(left / 36e5))}</b><small>saat kaldı</small></div>
      <div><i class="fa-solid fa-calendar-week"></i><b>${nf.format(Math.floor(days / 7))}</b><small>hafta kaldı</small></div>
      <div><i class="fa-solid fa-couch"></i><b>${nf.format(sat)}</b><small>hafta sonu kaldı</small></div>
      <div><i class="fa-solid fa-book-open-reader"></i><b>${nf.format(days * 4)}</b><small>saat çalışma (günde 4 sa)</small></div>
    </div>
    ${st ? `<div class="note${st.hot ? ' hot' : ''}"><i class="fa-solid ${st.icon}"></i>${esc(st.text)}</div>` : ''}
    ${steps.length > 1 ? `<div class="tl">${steps.map(s => `<div><i class="${s[1] < now ? 'done' : ''}"></i><span>${s[0]}</span><strong>${esc(fShort.format(s[1]))}</strong></div>`).join('')}</div>` : ''}
    <div class="cal"><span><i class="fa-regular fa-calendar-plus"></i>Takvime ekle</span>
      <a class="btn soft" href="${googleCalUrl(e)}" target="_blank" rel="noopener"><i class="fa-brands fa-google"></i>Google Takvim</a>
      <button class="btn soft" type="button" data-act="ics"><i class="fa-solid fa-mobile-screen"></i>Telefon takvimi</button>
    </div>
    <div class="dact">
      <button class="btn" type="button" data-act="pin"${isT ? ' disabled' : ''}><i class="fa-solid fa-thumbtack"></i>${isT ? 'Hedef sınavın' : 'Hedef sınav yap'}</button>
      <button class="btn soft" type="button" data-act="copy"><i class="fa-regular fa-copy"></i>Kopyala</button>
      <button class="btn soft" type="button" data-act="notify"><i class="fa-solid fa-paper-plane"></i>Bildirim gönder</button>
      ${e.user ? '<button class="btn soft" type="button" data-act="del"><i class="fa-regular fa-trash-can"></i>Sil</button>' : ''}
    </div>
    ${e.user ? '' : '<p class="fine">Tarihler ÖSYM takviminden alınmıştır; kesin bilgi için osym.gov.tr adresini kontrol edin.</p>'}
  </div>`;
  dlg.dataset.id = id;
  tick();
  if (!dlg.open) dlg.showModal();
}
dlg.addEventListener('click', ev => {
  if (ev.target === dlg) return dlg.close();
  const act = ev.target.closest('[data-act]')?.dataset.act;
  const e = all().find(x => x.id === dlg.dataset.id);
  if (!act || !e) return;
  if (act === 'close') dlg.close();
  if (act === 'pin') { pinned = e.id; store.set('pinned', pinned); renderAll(); openDetail(e.id); toast(`${e.name} hedef sınavın oldu`); }
  if (act === 'copy') copyText(shareText(e));
  if (act === 'ics') addToPhoneCal(e);
  if (act === 'notify') sendNotification(`⏳ ${e.name}`, `${daysLeft(e)} gün kaldı · ${fLong.format(e.date)}`, true);
  if (act === 'del') {
    userExams = userExams.filter(u => u.id !== e.id); store.set('user', userExams);
    if (pinned === e.id) { pinned = null; store.set('pinned', null); }
    dlg.close(); renderAll(); toast('Sınav silindi');
  }
});

/* ================= Kendi sınavını ekle ================= */
const addForm = $('#addForm');
$('#addDate').min = new Date().toLocaleDateString('sv-SE');
addForm.addEventListener('submit', ev => {
  ev.preventDefault();
  const name = $('#addName').value.trim(), day = $('#addDate').value, time = $('#addTime').value || '10:15';
  if (!name || !day) return;
  const date = new Date(`${day}T${time}:00+03:00`);
  if (!(date > new Date())) { $('#addDate').setCustomValidity('Gelecekte bir tarih seç'); $('#addDate').reportValidity(); return; }
  const id = 'user-' + Date.now();
  userExams.push({id, name, date: date.toISOString()}); store.set('user', userExams);
  pinned = id; store.set('pinned', pinned);
  addForm.reset(); $('#addTime').value = '10:15';
  filter = 'Benim'; query = ''; $('#q').value = '';
  renderAll();
  toast(`${name} eklendi ve hedef sınavın yapıldı`);
  $('#sayac').scrollIntoView({behavior: 'smooth'});
});
$('#addDate').addEventListener('input', e => e.target.setCustomValidity(''));

/* ================= Bildirimler ================= */
const N = Object.assign({daily: false, time: '20:00', pomo: true, last: ''}, store.get('notif', {}));
const canNotify = 'Notification' in window;
let swReg = null;
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').then(r => { swReg = r; }).catch(() => {});
}
function permission() {
  if (!canNotify) return 'unsupported';
  try { return Notification.permission; } catch { return 'unsupported'; }
}
function renderNotif() {
  const p = permission();
  $('#notifStatus').innerHTML = {
    granted: 'Durum: <b>Bildirimler açık</b> ✓',
    denied: 'Durum: <b>İzin reddedildi.</b> Adres çubuğundaki kilit simgesinden bildirimlere izin verebilirsin.',
    default: 'Durum: <b>Kapalı.</b> Açmak için aşağıdaki düğmeye bas.',
    unsupported: 'Durum: <b>Bu tarayıcı veya sayfa bildirimleri desteklemiyor.</b> Bildirimler sayfa içinde gösterilecek.'
  }[p];
  $('#notifEnable').hidden = p === 'granted' || p === 'unsupported';
  $('#notifDot').hidden = !(p === 'granted' && (N.daily || N.pomo));
  $('#nDaily').checked = N.daily; $('#nTime').value = N.time; $('#nPomo').checked = N.pomo;
}
async function enableNotif() {
  if (!canNotify) { toast('Bu tarayıcı bildirimleri desteklemiyor.'); return false; }
  try {
    const p = await Notification.requestPermission();
    renderNotif();
    if (p === 'granted') { sendNotification('Sınav Sayacı', 'Bildirimler açıldı. Hatırlatıcıların hazır!'); return true; }
    toast('Bildirim izni verilmedi.');
  } catch { toast('Bu sayfada bildirim izni istenemiyor.'); }
  return false;
}
async function sendNotification(title, body, fromUser = false) {
  if (permission() === 'default' && fromUser) { const ok = await enableNotif(); if (!ok) { toast(`${title} — ${body}`); return; } }
  if (permission() === 'granted') {
    const opts = {body, tag: 'sinav-sayaci-' + Date.now(), icon: 'icon.png', badge: 'icon.png'};
    try {
      const reg = swReg || (navigator.serviceWorker && await navigator.serviceWorker.getRegistration());
      if (reg) { await reg.showNotification(title, opts); if (fromUser) toast('Bildirim gönderildi'); return; }
      new Notification(title, opts);
      if (fromUser) toast('Bildirim gönderildi');
      return;
    } catch {}
  }
  toast(`${title} — ${body}`);
}
$('#notifEnable').addEventListener('click', enableNotif);
$('#notifTest').addEventListener('click', () => {
  const t = target();
  sendNotification(t ? `⏳ ${t.name}` : 'Sınav Sayacı', t ? `${daysLeft(t)} gün kaldı · Bugün de bir adım at!` : 'Bildirimler çalışıyor.', true);
});
$('#nDaily').addEventListener('change', async e => {
  N.daily = e.target.checked;
  if (N.daily && permission() === 'default') await enableNotif();
  store.set('notif', N); renderNotif();
  toast(N.daily ? `Her gün ${N.time}'de hatırlatılacak` : 'Günlük hatırlatma kapatıldı');
});
$('#nTime').addEventListener('change', e => { N.time = e.target.value || '20:00'; N.last = ''; store.set('notif', N); toast(`Hatırlatma saati: ${N.time}`); });
$('#nPomo').addEventListener('change', e => { N.pomo = e.target.checked; store.set('notif', N); renderNotif(); });
function checkDaily() {
  if (!N.daily) return;
  const now = new Date(), today = now.toLocaleDateString('sv-SE');
  const [h, m] = N.time.split(':').map(Number);
  if (N.last !== today && now.getHours() * 60 + now.getMinutes() >= h * 60 + m) {
    N.last = today; store.set('notif', N);
    const t = target(), studied = stats[dayKey()] || 0, goal = S.goal * 60;
    const rest = studied >= goal ? 'Bugünkü hedefini tamamladın, harika! 🎉' : `Bugün ${fmtStudy(studied)} çalıştın; hedefine ${fmtStudy(goal - studied)} kaldı.`;
    sendNotification(t ? `⏳ ${t.name}: ${daysLeft(t)} gün` : 'Çalışma zamanı', rest);
  }
}

/* ================= Odak sesleri (Web Audio ile üretilir, telifsiz) ================= */
const TRACKS = [
  {id: 'rain',  name: 'Yağmur',            desc: 'Cama vuran yumuşak yağmur',     icon: 'fa-cloud-rain',   h: 230},
  {id: 'ocean', name: 'Okyanus',           desc: 'Yavaşça gelip giden dalgalar',  icon: 'fa-water',        h: 200},
  {id: 'fire',  name: 'Şömine',            desc: 'Çıtırdayan sıcak ateş',         icon: 'fa-fire',         h: 35},
  {id: 'pad',   name: 'Ambiyans',          desc: 'Uzayan sakin akorlar',          icon: 'fa-moon',         h: 285},
  {id: 'piano', name: 'Piyano damlaları',  desc: 'Rastgele yumuşak notalar',      icon: 'fa-music',        h: 320},
  {id: 'brown', name: 'Kahverengi gürültü', desc: 'Derin, odaklayan uğultu',       icon: 'fa-wind',         h: 70}
];
const M = Object.assign({vol: 60, track: 'rain', link: false}, store.get('music', {}));
let AC = null, master = null, playing = null;
function audioCtx() {
  if (!AC) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    AC = new C();
    master = AC.createGain(); master.gain.value = (M.vol / 100) ** 2; master.connect(AC.destination);
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
const bufCache = {};
function noiseBuf(type) {
  if (bufCache[type]) return bufCache[type];
  const len = AC.sampleRate * 6, b = AC.createBuffer(2, len, AC.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let last = 0, b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (type === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      else if (type === 'pink') {
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
      } else d[i] = w;
    }
  }
  return (bufCache[type] = b);
}
function noise(type) { const s = AC.createBufferSource(); s.buffer = noiseBuf(type); s.loop = true; s.start(); return s; }
function filt(type, freq, q = 0.7) { const f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; }
function gain(v) { const g = AC.createGain(); g.gain.value = v; return g; }
function lfo(freq, depth, param) { const o = AC.createOscillator(), g = gain(depth); o.frequency.value = freq; o.connect(g); g.connect(param); o.start(); return o; }
function chain(...n) { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; }
function space(out) { /* yumuşak yankı: geri beslemeli gecikme */
  const d = AC.createDelay(2), fb = gain(0.38), lp = filt('lowpass', 2200), wet = gain(0.32);
  d.delayTime.value = 0.42; d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(wet); wet.connect(out);
  return d;
}
const midi = n => 440 * 2 ** ((n - 69) / 12);

const BUILD = {
  rain(out, T) {
    chain(noise('pink'), filt('highpass', 500), filt('lowpass', 6500), gain(0.55), out);
    const rumble = chain(noise('brown'), filt('lowpass', 700), gain(0.35)); rumble.connect(out);
    lfo(0.13, 0.12, rumble.gain);
    const drop = noiseBuf('white');
    T.push(setInterval(() => { /* tek tük damlalar */
      if (Math.random() > 0.35) return;
      const s = AC.createBufferSource(), g = gain(0), f = filt('bandpass', 2500 + Math.random() * 3500, 4);
      s.buffer = drop; chain(s, f, g, out);
      const t = AC.currentTime; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.1 + Math.random() * 0.15, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      s.start(t, Math.random() * 5, 0.08);
    }, 60));
  },
  ocean(out) {
    const f = filt('lowpass', 650, 0.9), g = gain(0.5);
    chain(noise('brown'), f, g, out);
    lfo(0.075, 0.42, g.gain); lfo(0.075, 420, f.frequency);
    const foam = gain(0.08); chain(noise('pink'), filt('highpass', 1800), foam, out); lfo(0.075, 0.07, foam.gain);
  },
  fire(out, T) {
    chain(noise('brown'), filt('lowpass', 320), gain(0.45), out);
    const pop = noiseBuf('white');
    T.push(setInterval(() => {
      const n = Math.random() < 0.15 ? 3 : 1;
      for (let i = 0; i < n; i++) {
        if (Math.random() > 0.3) continue;
        const s = AC.createBufferSource(), g = gain(0), f = filt('highpass', 1200 + Math.random() * 2500);
        s.buffer = pop; chain(s, f, g, out);
        const t = AC.currentTime + Math.random() * 0.05, len = 0.004 + Math.random() * 0.02;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15 + Math.random() * 0.35, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        s.start(t, Math.random() * 5, len + 0.01);
      }
    }, 55));
  },
  pad(out, T) {
    const bus = gain(0.2), lp = filt('lowpass', 1400); chain(bus, lp, out); lp.connect(space(out));
    const chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]];
    let k = 0;
    const play = () => {
      const t = AC.currentTime, notes = chords[k++ % chords.length];
      notes.forEach((n, i) => {
        [0, 6].forEach(det => {
          const o = AC.createOscillator(), g = gain(0);
          o.type = i === 0 ? 'sine' : 'triangle'; o.frequency.value = midi(n - (i === 0 ? 12 : 0)); o.detune.value = det;
          chain(o, g, bus);
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 3); g.gain.setValueAtTime(0.12, t + 7); g.gain.linearRampToValueAtTime(0, t + 11);
          o.start(t); o.stop(t + 11.2);
        });
      });
    };
    play(); T.push(setInterval(play, 8000));
  },
  piano(out, T) {
    const bus = gain(0.35); bus.connect(out); bus.connect(space(out));
    const scale = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79];
    let next = 0;
    T.push(setInterval(() => {
      const t = AC.currentTime;
      if (t < next) return;
      next = t + 0.45 + Math.random() * 1.2;
      const n = scale[Math.floor(Math.random() * scale.length)], f = midi(n);
      [[1, 'triangle', 0.22], [2, 'sine', 0.06]].forEach(([mul, type, v]) => {
        const o = AC.createOscillator(), g = gain(0);
        o.type = type; o.frequency.value = f * mul; chain(o, filt('lowpass', 2600), g, bus);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
        o.start(t); o.stop(t + 3);
      });
    }, 100));
  },
  brown(out) { chain(noise('brown'), filt('lowpass', 420), gain(0.75), out); }
};

function playTrack(id) {
  if (!audioCtx()) { toast('Bu tarayıcı ses üretimini desteklemiyor.'); return; }
  stopTrack();
  const out = gain(0), timers = [];
  out.connect(master);
  out.gain.setValueAtTime(0, AC.currentTime); out.gain.linearRampToValueAtTime(1, AC.currentTime + 1.5);
  BUILD[id](out, timers);
  playing = {id, out, timers};
  M.track = id; store.set('music', M);
  renderMusic();
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({title: TRACKS.find(t => t.id === id).name, artist: 'Sınav Sayacı · Odak sesleri'});
      navigator.mediaSession.setActionHandler('pause', () => stopTrack());
      navigator.mediaSession.setActionHandler('play', () => playTrack(M.track));
    } catch {}
  }
}
function stopTrack() {
  if (!playing) return;
  const p = playing; playing = null;
  p.timers.forEach(clearInterval);
  const t = AC.currentTime;
  p.out.gain.cancelScheduledValues(t); p.out.gain.setValueAtTime(p.out.gain.value, t); p.out.gain.linearRampToValueAtTime(0, t + 0.8);
  setTimeout(() => p.out.disconnect(), 900);
  renderMusic();
}
function renderMusic() {
  $('#tracks').innerHTML = TRACKS.map(t => `<button class="trk-card" type="button" data-track="${t.id}" aria-pressed="${playing?.id === t.id}" style="--h:${t.h}">
    <span class="ti"><i class="fa-solid ${t.icon}"></i></span><i class="fa-solid ${playing?.id === t.id ? 'fa-circle-pause' : 'fa-circle-play'} st"></i>
    <span><strong>${t.name}</strong><small>${t.desc}</small></span></button>`).join('');
  const cur = TRACKS.find(t => t.id === (playing?.id || M.track));
  $('#nowName').textContent = playing ? cur.name : `${cur.name} (duraklatıldı)`;
  $('#mIco').className = 'fa-solid ' + (playing ? 'fa-pause' : 'fa-play');
  $('#mToggle').setAttribute('aria-label', playing ? 'Duraklat' : 'Oynat');
  $('#eq').classList.toggle('on', !!playing);
  $('#mVol').value = M.vol; $('#mLink').checked = M.link;
  $('#miniMusic').innerHTML = `<i class="fa-solid fa-headphones"></i>Odak sesi: <button type="button" id="miniBtn"><i class="fa-solid ${playing ? 'fa-pause' : 'fa-play'}"></i>${esc(cur.name)}</button>`;
}
$('#tracks').addEventListener('click', e => { const b = e.target.closest('[data-track]'); if (!b) return; playing?.id === b.dataset.track ? stopTrack() : playTrack(b.dataset.track); });
$('#mToggle').addEventListener('click', () => playing ? stopTrack() : playTrack(M.track));
$('#miniMusic').addEventListener('click', e => { if (e.target.closest('#miniBtn')) playing ? stopTrack() : playTrack(M.track); });
$('#mVol').addEventListener('input', e => { M.vol = +e.target.value; store.set('music', M); if (master) master.gain.setTargetAtTime((M.vol / 100) ** 2, AC.currentTime, 0.05); });
$('#mLink').addEventListener('change', e => { M.link = e.target.checked; store.set('music', M); toast(M.link ? 'Odaklanma başlayınca seçili ses çalacak' : 'Otomatik çalma kapatıldı'); });

/* ================= Çalışma zamanlayıcısı ================= */
const S = Object.assign({work: 25, short: 5, long: 15, rounds: 4, goal: 240}, store.get('settings', {}));
let stats = store.get('stats', {});
let T = Object.assign({mode: 'pomo', phase: 'work', done: 0, acc: 0, since: null, cdMin: 45, finished: false}, store.get('timer', {}));
let loop = null;
const C = 2 * Math.PI * 110;
$('#ringVal').style.strokeDasharray = C;

const dayKey = (dt = new Date()) => dt.toLocaleDateString('sv-SE');
const elapsed = () => T.acc + (T.since ? Date.now() - T.since : 0);
const total = () => T.mode === 'sw' ? null : 60000 * (T.mode === 'cd' ? T.cdMin : T.phase === 'work' ? S.work : T.phase === 'short' ? S.short : S.long);
const study = () => T.mode !== 'pomo' || T.phase === 'work';
const fmtClock = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600); return (h ? h + ':' : '') + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60); };
const fmtStudy = sec => { const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60); return h ? (m ? `${h} sa ${m} dk` : `${h} sa`) : `${m} dk`; };

function addStudy(ms) {
  if (ms < 30000) return;
  const k = dayKey(); stats[k] = (stats[k] || 0) + Math.round(ms / 1000); store.set('stats', stats); renderStats();
}
function saveTimer() { store.set('timer', T); }
function beep() {
  const ctx = audioCtx(); if (!ctx) return;
  [0, 0.3, 0.6].forEach((off, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + off;
    o.frequency.value = [660, 880, 990][i]; o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.start(t); o.stop(t + 0.4);
  });
  try { navigator.vibrate?.([200, 100, 200]); } catch {}
}
function start() {
  if (T.since) return;
  if (T.finished) { T.acc = 0; T.finished = false; }
  audioCtx();
  T.since = Date.now(); run(); saveTimer();
  if (M.link && study() && !playing) playTrack(M.track);
}
function pause() { if (!T.since) return; T.acc = elapsed(); T.since = null; stopLoop(); saveTimer(); renderTimer(); if (M.link) stopTrack(); }
function run() { stopLoop(); loop = setInterval(step, 250); renderTimer(); }
function stopLoop() { clearInterval(loop); loop = null; }
function advance(count) {
  T.acc = 0; T.finished = false;
  if (T.phase === 'work') { if (count) T.done++; T.phase = count && T.done % S.rounds === 0 ? 'long' : 'short'; }
  else T.phase = 'work';
}
function step() {
  const tot = total();
  if (tot && elapsed() >= tot) {
    T.since = null; stopLoop();
    if (study()) addStudy(tot);
    beep();
    let msg;
    if (T.mode === 'pomo') {
      const wasWork = T.phase === 'work';
      advance(true);
      msg = wasWork ? (T.phase === 'long' ? 'Harika! Uzun mola zamanı 🎉' : 'Güzel iş! Kısa bir mola ver ☕') : 'Mola bitti, odaklanma zamanı 💪';
      if (wasWork) { T.since = Date.now(); run(); if (M.link) stopTrack(); }
    } else { T.acc = tot; T.finished = true; msg = 'Süre doldu! Tebrikler 🎯'; if (M.link) stopTrack(); }
    toast(msg);
    if (N.pomo && permission() === 'granted' && document.hidden) sendNotification('Sınav Sayacı', msg);
    saveTimer();
  }
  renderTimer();
}
function reset() { if (study() && !T.finished) addStudy(elapsed()); T.since = null; T.acc = 0; T.finished = false; stopLoop(); saveTimer(); renderTimer(); }
function setMode(m) { if (m === T.mode) return; reset(); T.mode = m; T.phase = 'work'; saveTimer(); renderTimer(); }

function renderTimer() {
  const tot = total(), el = elapsed();
  const left = tot ? Math.max(0, tot - el) : el;
  const prog = tot ? Math.min(1, el / tot) : (el % 60000) / 60000;
  $('#clock').textContent = fmtClock(left);
  $('#ringVal').style.strokeDashoffset = C * (1 - prog);
  $('#ring').classList.toggle('brk', T.mode === 'pomo' && T.phase !== 'work');
  $('#phase').textContent = T.mode === 'sw' ? 'Kronometre' : T.mode === 'cd' ? 'Odak süresi' : {work: 'Odaklan', short: 'Kısa mola', long: 'Uzun mola'}[T.phase];
  const filled = T.mode === 'pomo' ? (T.phase === 'long' && T.done ? S.rounds : T.done % S.rounds) : 0;
  $('#dots').innerHTML = T.mode === 'pomo' ? Array.from({length: S.rounds}, (_, i) => `<i class="${i < filled ? 'on' : ''}"></i>`).join('') : '';
  $$('#tmodes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === T.mode));
  $('#toggleIco').className = 'fa-solid ' + (T.since ? 'fa-pause' : 'fa-play');
  $('#toggle').setAttribute('aria-label', T.since ? 'Duraklat' : 'Başlat');
  $('#reset').disabled = el === 0;
  $('#skip').hidden = T.mode !== 'pomo';
  $('#presets').hidden = $('#stepper').hidden = T.mode === 'sw';
  $$('.pomo-only').forEach(l => l.hidden = T.mode !== 'pomo');
  const curMin = T.mode === 'pomo' ? S.work : T.cdMin;
  if (document.activeElement !== $('#stepVal')) $('#stepVal').value = curMin;
  $('#stepLbl').textContent = T.mode === 'pomo' ? 'dk odak' : 'dk süre';
  const list = T.mode === 'pomo' ? [15, 20, 25, 30, 40, 45, 50, 60, 90] : [15, 30, 45, 60, 90, 135, 165];
  if (T.mode !== 'sw') $('#presets').innerHTML = list.map(m => `<button class="chip" type="button" data-m="${m}" aria-pressed="${curMin === m}">${T.mode === 'cd' && m === 135 ? 'TYT 135 dk' : T.mode === 'cd' && m === 165 ? 'AYT 165 dk' : m + ' dk'}</button>`).join('');
  document.title = T.since ? `${fmtClock(left)} · Sınav Sayacı` : 'Sınav Sayacı';
}
function renderStats() {
  const now = new Date(), today = stats[dayKey(now)] || 0, goal = S.goal * 60;
  $('#today').textContent = fmtStudy(today);
  $('#goalBar').style.width = Math.min(100, today / goal * 100) + '%';
  $('#goalTxt').textContent = fmtStudy(goal);
  $('#totalTxt').textContent = fmtStudy(Object.values(stats).reduce((a, b) => a + b, 0));
  let streak = 0; const dt = new Date();
  if ((stats[dayKey(dt)] || 0) < 60) dt.setDate(dt.getDate() - 1);
  while ((stats[dayKey(dt)] || 0) >= 60) { streak++; dt.setDate(dt.getDate() - 1); }
  $('#streak').textContent = `${streak} gün seri`;
  const days = Array.from({length: 7}, (_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return x; });
  const max = Math.max(goal, ...days.map(x => stats[dayKey(x)] || 0));
  $('#week').innerHTML = days.map((x, i) => {
    const v = stats[dayKey(x)] || 0;
    return `<div title="${esc(fmtStudy(v))}"><small>${v >= 60 ? esc(fmtStudy(v)) : ''}</small><span class="b${v >= goal ? ' hit' : ''}${i === 6 ? ' today' : ''}" style="height:${(v / max * 78).toFixed(1)}%"></span><span>${esc(fDay.format(x))}</span></div>`;
  }).join('');
}

$('#toggle').addEventListener('click', () => T.since ? pause() : start());
$('#reset').addEventListener('click', () => { reset(); toast('Sayaç sıfırlandı'); });
$('#skip').addEventListener('click', () => { if (study() && !T.finished) addStudy(elapsed()); T.since = null; stopLoop(); advance(false); saveTimer(); renderTimer(); });
$('#tmodes').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
// Süre ayarı: Pomodoro'da odak süresini, Sayaç'ta toplam süreyi değiştirir
function setMinutes(v) {
  const max = T.mode === 'pomo' ? 120 : 300;
  v = Math.max(1, Math.min(max, Math.round(v) || 1));
  const cur = T.mode === 'pomo' ? S.work : T.cdMin;
  if (v === cur) { renderTimer(); return; }
  if (T.mode === 'cd' || T.phase === 'work') reset();
  if (T.mode === 'pomo') { S.work = v; store.set('settings', S); $('#sWork').value = v; } else T.cdMin = v;
  saveTimer(); renderTimer();
  toast(T.mode === 'pomo' ? `Odak süresi ${v} dakika` : `Süre ${v} dakika`);
}
$('#presets').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) setMinutes(+b.dataset.m); });
$('#stepper').addEventListener('click', e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const cur = T.mode === 'pomo' ? S.work : T.cdMin;
  setMinutes(+b.dataset.d > 0 ? (cur < 5 ? 5 : cur + 5) : (cur <= 5 ? cur - 1 : cur - 5));
});
$('#stepVal').addEventListener('change', e => setMinutes(+e.target.value));
$('#stepVal').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });

const FIELDS = {sWork: 'work', sShort: 'short', sLong: 'long', sRounds: 'rounds'};
for (const [id, k] of Object.entries(FIELDS)) {
  const inp = document.getElementById(id); inp.value = S[k];
  inp.addEventListener('change', () => {
    const v = Math.round(+inp.value);
    if (v >= +inp.min && v <= +inp.max) { S[k] = v; store.set('settings', S); renderTimer(); toast('Ayar kaydedildi'); }
    else { inp.value = S[k]; toast(`${inp.min}–${inp.max} arasında bir değer gir`); }
  });
}
$('#sGoal').value = S.goal / 60;
$('#sGoal').addEventListener('change', e => {
  const v = Math.round(+e.target.value);
  if (v >= 1 && v <= 14) { S.goal = v * 60; store.set('settings', S); renderStats(); toast('Günlük hedef kaydedildi'); }
  else { e.target.value = S.goal / 60; toast('1–14 saat arasında bir değer gir'); }
});

/* ================= Mobil alt menü: bulunulan bölümü işaretle ================= */
const secs = ['sayac', 'sinavlar', 'zamanlayici', 'muzik'].map(id => document.getElementById(id));
const navObs = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) $$('.mnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); });
}, {rootMargin: '-45% 0px -50% 0px'});
secs.forEach(s => navObs.observe(s));

const QUOTES = [
  'Bugün attığın küçük adım, sınav günü büyük bir fark olacak.',
  'Başarı, her gün tekrarlanan küçük çabaların toplamıdır.',
  'Yorulduğunda dinlen, ama asla vazgeçme.',
  'Bugün çalıştığın her dakika, yarınki rahatlığına yatırımdır.',
  'Hedefini unutma; zor sorular seni ona yaklaştırıyor.',
  'Mükemmel olmak zorunda değilsin, sadece devam etmelisin.',
  'Bir soru daha çöz, bir sayfa daha oku. Fark tam burada başlar.',
  'Motivasyon gelip gider; düzenli çalışma kalıcıdır.',
  'Sınav bir gün sürer, hazırlık her gün.',
  'Kendinle yarış: dünkü halinden bir adım öndesin.',
  'Zor günler, güçlü öğrenciler yetiştirir.',
  'Odaklan, derin bir nefes al, bir Pomodoro daha.',
  'Hayalindeki okul, bugünkü çalışmanın sonucudur.',
  'Yavaş ilerlemek, hiç ilerlememekten iyidir.',
  'Yanlışların sana neyi çalışman gerektiğini söyler; onları dinle.',
  'Bugün zor geliyorsa, büyüyorsun demektir.',
  'Telefonu bırak, kitabı aç; geleceğin seni bekliyor.',
  'Her deneme, sınav gününe yapılan bir provadır.',
  'İnandığın hedef için çalışmak seni yormaz, güçlendirir.',
  'Erteleme; bugünün işi, bugünün zaferidir.',
  'Başlamak için mükemmel anı bekleme; o an şimdi.',
  'Netlerin artmıyorsa yöntemini değiştir, hedefini değil.',
  'Emek boşa gitmez; sadece meyvesini vereceği günü bekler.',
  'Sabır ve tekrar, en sadık iki çalışma arkadaşındır.',
  'Bugünün yorgunluğu, yarının gururu olacak.',
  'Rakibin başkası değil, dünkü sensin.',
  'Bir saat tam odak, üç saat dağınık çalışmadan değerlidir.',
  'Hedefin net, adımların kararlı olsun.',
  'Zor olanı seçtin; çünkü değerli olan genelde zordur.',
  'Küçük hedefler koy ve her birini kutla.',
  'Kendine güven; buraya kadar boşuna gelmedin.',
  'Bugün olmadıysa yarın yeniden başla. Önemli olan bırakmamak.',
  'Başarı bir varış noktası değil, her sabah verilen bir karardır.',
  'Dinlenmek de çalışmanın bir parçasıdır; kendine iyi bak.',
  'Hayallerin için ayırdığın her saat, sana geri döner.',
  'Bir konu bitti mi? Harika! Sıradaki seni bekliyor.',
  'Sessiz geçen çalışma saatleri, sonuç günü konuşur.',
  'Zaman herkese eşit verilir; farkı onu nasıl kullandığın yaratır.',
  'Bugün de masanın başındasın. Bu bile başlı başına bir başarı.',
  'Sınavdan gülümseyerek çıkacağın günü hayal et ve çalışmaya devam et.',
  'Dün çözemediğin soruyu bugün çözüyorsan, doğru yoldasın.',
  'Az ama her gün; işte başarının sırrı.'
];
/* ================= Motivasyon sözü: her açılışta yenilenir ================= */
let qIdx = (() => { const last = store.get('qLast', -1); let i; do { i = Math.floor(Math.random() * QUOTES.length); } while (i === last && QUOTES.length > 1); store.set('qLast', i); return i; })();
function renderQuote(anim) {
  const el = $('#quoteTxt');
  el.textContent = QUOTES[qIdx];
  if (anim) { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); }
  $('#scQuote').textContent = '“' + QUOTES[qIdx] + '”';
}
$('#quoteNext').addEventListener('click', e => {
  qIdx = (qIdx + 1 + Math.floor(Math.random() * (QUOTES.length - 1))) % QUOTES.length;
  store.set('qLast', qIdx); renderQuote(true);
  const b = e.currentTarget; b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin');
});

/* ================= Takvime ekle ================= */
const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
const icsUTC = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const icsDay = d => new Date(d).toLocaleDateString('sv-SE', {timeZone: TZ}).replace(/-/g, '');
const nextDay = d => icsDay(new Date(new Date(d).getTime() + DAY));
function icsFor(e) {
  const stamp = icsUTC(Date.now()), uid = (k) => `${e.id}-${k}@sinavsayaci`;
  const ev = [];
  const alarm = (trig, txt) => `BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${icsEsc(txt)}\r\nTRIGGER:${trig}\r\nEND:VALARM`;
  ev.push(['BEGIN:VEVENT', `UID:${uid('sinav')}`, `DTSTAMP:${stamp}`, `DTSTART:${icsUTC(e.date)}`, `DTEND:${icsUTC(e.date.getTime() + 3 * 36e5)}`,
    `SUMMARY:${icsEsc('📝 ' + e.name)}`, `DESCRIPTION:${icsEsc('Sınav günü. Kimlik belgeni ve sınav giriş belgeni unutma! Kesin bilgi: osym.gov.tr')}`,
    alarm('-P1D', e.name + ' yarın!'), alarm('-PT2H', e.name + ' 2 saat sonra başlıyor'), 'END:VEVENT'].join('\r\n'));
  const day = (k, d, title, trig) => ev.push(['BEGIN:VEVENT', `UID:${uid(k)}`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${icsDay(d)}`, `DTEND;VALUE=DATE:${nextDay(d)}`,
    `SUMMARY:${icsEsc(title)}`, alarm(trig, title), 'END:VEVENT'].join('\r\n'));
  const now = Date.now();
  if (e.aS && e.aS > now - DAY) day('bs', e.aS, `${e.name}: başvurular başlıyor`, '-PT15H');
  if (e.aE && e.aE > now - DAY) day('be', e.aE, `${e.name}: son başvuru günü`, '-P1DT15H');
  if (e.res && e.res > now - DAY) day('sonuc', e.res, `${e.name}: sonuçlar açıklanıyor`, '-PT15H');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sinav Sayaci//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...ev, 'END:VCALENDAR'].join('\r\n');
}
// Claude sayfasında dosyalar platformun indirme izniyle kaydedilir; normal sitede bağlantıyla iner
const dlCap = window.claude?.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);
async function downloadBlob(blob, name) {
  const cap = await dlCap;
  if (cap) {
    try { await cap.save({filename: name, data: blob}); return true; }
    catch (err) { if (err?.code === 'declined') return false; if (err?.code === 'host_unavailable') { toast('Bu uygulama dosya kaydedemiyor; sayfayı tarayıcıda aç'); return false; } }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
const slug = s => norm(s).replace(/ /g, '-') || 'sinav';
async function addToPhoneCal(e) {
  if (await downloadBlob(new Blob([icsFor(e)], {type: 'text/calendar;charset=utf-8'}), slug(e.name) + '.ics')) toast('Takvim dosyası indirildi; açınca takvimine eklenir');
}
function googleCalUrl(e) {
  const det = [`${e.name} sınav günü.`, e.aS && e.aE ? `Başvuru: ${fShort.format(e.aS)} – ${fShort.format(e.aE)}` : '', e.res ? `Sonuç: ${fShort.format(e.res)}` : '', 'Kesin bilgi: osym.gov.tr'].filter(Boolean).join('\n');
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('📝 ' + e.name) +
    '&dates=' + icsUTC(e.date) + '/' + icsUTC(e.date.getTime() + 3 * 36e5) + '&details=' + encodeURIComponent(det) + '&ctz=Europe/Istanbul';
}
$('#heroCal').addEventListener('click', () => { const t = target(); if (t) { openDetail(t.id); setTimeout(() => dlg.querySelector('.cal')?.scrollIntoView({block: 'nearest', behavior: 'smooth'}), 250); } });

/* ================= Paylaşılabilir çalışma kartı ================= */
function cardData() {
  const k = dayKey(), live = (T.since && study() && !T.finished) ? elapsed() / 1000 : 0;
  const todaySec = (stats[k] || 0) + live;
  const min = Math.floor(todaySec / 60);
  let week = live;
  for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); week += stats[dayKey(d)] || 0; }
  let streak = 0; const dt = new Date();
  if ((stats[dayKey(dt)] || 0) + live < 60) dt.setDate(dt.getDate() - 1);
  while ((stats[dayKey(dt)] || 0) + (dayKey(dt) === k ? live : 0) >= 60) { streak++; dt.setDate(dt.getDate() - 1); }
  const goal = Math.min(999, Math.round(todaySec / (S.goal * 60) * 100));
  const t = target();
  return {min, week: fmtStudy(week), streak, goal, exam: t ? {name: t.name, days: daysLeft(t)} : null, date: fLong.format(new Date()).replace(/ \d{4}/, '')};
}
let lastCard = '';
function renderShareCard() {
  const d = cardData(), sig = JSON.stringify(d);
  if (sig === lastCard) return; lastCard = sig;
  $('#scMin').textContent = nf.format(d.min);
  $('#scStreak').textContent = d.streak;
  $('#scGoal').textContent = '%' + d.goal;
  $('#scWeek').textContent = d.week;
  $('#scDate').textContent = d.date;
  $('#scRing').style.strokeDashoffset = 326.7 * (1 - Math.min(1, d.goal / 100));
  $('#scExam').innerHTML = d.exam ? `${esc(d.exam.name)} sınavına <b>${nf.format(d.exam.days)} gün</b> kaldı` : '';
}
function wrapLines(ctx, text, maxW) {
  const words = text.split(' '), lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
async function drawCard() {
  try { await Promise.all(['800 100px Rubik', '700 40px Rubik', '600 40px Inter', 'italic 500 40px Inter'].map(f => document.fonts.load(f))); } catch {}
  const d = cardData(), W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'), acc = theme.acc;
  const shade = (hex, amt) => { const n = parseInt(hex.slice(1), 16); const f = c => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  const g = ctx.createRadialGradient(W * .8, 0, 0, W * .8, 0, H * 1.05);
  g.addColorStop(0, shade(acc, .45)); g.addColorStop(.42, acc); g.addColorStop(1, shade(acc, -.45));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 60;
  for (const [x, y, r] of [[W + 60, 120, 520], [W + 60, 120, 300], [-120, H - 260, 380]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic';
  // üst satır: logo ve tarih
  ctx.save(); ctx.translate(90, 110); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(30, 30, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(30, 30, 26, -Math.PI / 2, Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, 16); ctx.lineTo(40, 16); ctx.lineTo(30, 30); ctx.closePath(); ctx.moveTo(20, 44); ctx.lineTo(40, 44); ctx.lineTo(30, 30); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.font = '700 44px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Sınav Sayacı', 170, 156);
  ctx.font = '500 36px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.globalAlpha = .9; ctx.fillText(d.date, W - 90, 154); ctx.globalAlpha = 1;
  // halka
  const cx = W / 2, cy = 640, R = 330;
  ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  const p = Math.min(1, d.goal / 100);
  if (p > 0) { ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); ctx.stroke(); }
  ctx.textAlign = 'center';
  ctx.font = '600 38px Inter, sans-serif'; ctx.globalAlpha = .85; ctx.fillText('BUGÜN', cx, cy - 150); ctx.globalAlpha = 1;
  const num = nf.format(d.min); let fs = 250; ctx.font = `800 ${fs}px Rubik, sans-serif`;
  while (ctx.measureText(num).width > 500 && fs > 120) { fs -= 10; ctx.font = `800 ${fs}px Rubik, sans-serif`; }
  ctx.fillText(num, cx, cy + fs * .36);
  ctx.font = '600 46px Inter, sans-serif'; ctx.fillText('dakika çalıştım', cx, cy + 170);
  // istatistik kutuları
  const boxes = [[String(d.streak), 'gün seri'], ['%' + d.goal, 'günlük hedef'], [d.week, 'bu hafta']];
  const bw = 280, gap = 30, bx = (W - (bw * 3 + gap * 2)) / 2, by = 1060;
  boxes.forEach(([v, l], i) => {
    const x = bx + i * (bw + gap); ctx.fillStyle = 'rgba(255,255,255,.15)'; rrect(ctx, x, by, bw, 190, 40); ctx.fill();
    ctx.fillStyle = '#fff'; let f = 64; ctx.font = `800 ${f}px Rubik, sans-serif`; while (ctx.measureText(v).width > bw - 30 && f > 30) { f -= 4; ctx.font = `800 ${f}px Rubik, sans-serif`; }
    ctx.fillText(v, x + bw / 2, by + 100); ctx.font = '500 32px Inter, sans-serif'; ctx.globalAlpha = .85; ctx.fillText(l, x + bw / 2, by + 152); ctx.globalAlpha = 1;
  });
  // hedef sınav
  let y = 1310;
  if (d.exam) {
    ctx.font = '700 40px Inter, sans-serif';
    const lines = wrapLines(ctx, `${d.exam.name} sınavına ${nf.format(d.exam.days)} gün kaldı`, 820);
    const h = 60 + lines.length * 54; ctx.fillStyle = '#fff'; rrect(ctx, 90, y, W - 180, h, 40); ctx.fill();
    ctx.fillStyle = shade(acc, -.25); lines.forEach((l, i) => ctx.fillText(l, cx, y + 76 + i * 54)); y += h + 60;
  }
  // söz
  ctx.fillStyle = '#fff'; ctx.font = 'italic 500 42px Inter, sans-serif'; ctx.globalAlpha = .95;
  wrapLines(ctx, '“' + QUOTES[qIdx] + '”', 860).slice(0, 4).forEach((l, i) => ctx.fillText(l, cx, y + 40 + i * 60)); ctx.globalAlpha = 1;
  ctx.font = '600 38px Inter, sans-serif'; ctx.globalAlpha = .9; ctx.fillText('@pekistirags · Sınav Sayacı', cx, H - 110); ctx.globalAlpha = 1;
  return new Promise(r => cv.toBlob(r, 'image/png'));
}
$('#dlCard').addEventListener('click', async () => { const b = await drawCard(); if (b && await downloadBlob(b, `calisma-kartim-${dayKey()}.png`)) toast('Çalışma kartın indirildi'); });
$('#shareCard').addEventListener('click', async () => {
  const b = await drawCard(); if (!b) return;
  const file = new File([b], `calisma-kartim-${dayKey()}.png`, {type: 'image/png'});
  const d = cardData(), text = `Bugün ${d.min} dakika çalıştım! 📚 #SınavSayacı @pekistirags`;
  if (navigator.canShare?.({files: [file]})) { try { await navigator.share({files: [file], text}); return; } catch (err) { if (err.name === 'AbortError') return; } }
  if (await downloadBlob(b, file.name)) toast('Görsel indirildi; galeriden paylaşabilirsin');
});

/* ================= İnternetsiz çalışma ve uygulama olarak yükleme ================= */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('#installBtn').hidden = false; });
$('#installBtn').addEventListener('click', async () => {
  if (!installEvt) return; installEvt.prompt();
  const r = await installEvt.userChoice.catch(() => null); installEvt = null; $('#installBtn').hidden = true;
  if (r?.outcome === 'accepted') toast('Sınav Sayacı ana ekrana eklendi');
});
window.addEventListener('appinstalled', () => { $('#installBtn').hidden = true; });
window.addEventListener('offline', () => toast('İnternet yok; Sınav Sayacı çevrimdışı çalışmaya devam ediyor'));
window.addEventListener('online', () => toast('İnternet bağlantısı geri geldi'));

/* ================= Açılış ve geçiş efektleri ================= */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Menüden bir bölüme geçince bölüm bulanıklıktan netleşerek açılır
function flash(el) {
  if (!el || calm) return;
  el.classList.remove('blurin'); void el.offsetWidth; el.classList.add('blurin');
}
$$('main > section').forEach(s => s.addEventListener('animationend', e => { if (e.target === s) s.classList.remove('blurin'); }));
$$('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
  const t = document.getElementById(a.getAttribute('href').slice(1));
  $$('.panel-drop').forEach(p => { if (!p.hidden) togglePanel(p.id, false); });
  flash(t);
}));
// Kaydırırken kartlar yumuşakça belirir
if (!calm && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('rv-on');
  const rvObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rvObs.unobserve(en.target); } }), {rootMargin: '0px 0px -8% 0px'});
  $$('main > section:not(.hero) .head, main > section .card, .search, .chips, .tracks, .player').forEach(el => { el.classList.add('rv'); rvObs.observe(el); });
}
// Açılış ekranı
const splash = $('#splash');
if (splash) {
  const hide = () => { splash.classList.add('gone'); document.body.classList.add('ready'); setTimeout(() => splash.remove(), 700); };
  calm ? hide() : setTimeout(hide, 900);
}

/* ================= Başlat ================= */
renderAll(); renderTimer(); renderStats(); renderMusic(); renderNotif(); renderQuote(); renderShareCard();
setInterval(renderShareCard, 5000);
if (T.since) run();
setInterval(tick, 1000);
setInterval(checkDaily, 30000); checkDaily();
document.addEventListener('visibilitychange', () => { if (!document.hidden) { tick(); renderTimer(); checkDaily(); } });
}
