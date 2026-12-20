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
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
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

const SOCIAL = [
  {cls: 'x', icon: 'fa-brands fa-x-twitter', name: 'X (Twitter)', handle: '@pekistir', url: 'https://x.com/pekistir'},
  {cls: 'ig', icon: 'fa-brands fa-instagram', name: 'Instagram', handle: '@pekistirags', url: 'https://www.instagram.com/pekistirags'},
  {cls: 'th', icon: 'fa-brands fa-threads', name: 'Threads', handle: '@pekistirags', url: 'https://www.threads.net/@pekistirags'},
  {cls: 'tg', icon: 'fa-brands fa-telegram', name: 'Telegram', handle: '@pekistirags', url: 'https://t.me/pekistirags'}
];
$('#social').innerHTML = SOCIAL.map(s => `<a class="soc" href="${s.url}" target="_blank" rel="noopener"><span class="ic ${s.cls}"><i class="${s.icon}"></i></span><span><strong>${s.name}</strong><small>${s.handle}</small></span><i class="fa-solid fa-arrow-up-right-from-square go"></i></a>`).join('');
$('#footLinks').innerHTML = SOCIAL.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name} ${s.handle}"><i class="${s.icon}"></i></a>`).join('');

/* tema rengi ve görünüm */
const PALETTE = [['Çivit', '#4f4fd0'], ['Okyanus', '#0b6fa8'], ['Zümrüt', '#0e8a5f'], ['Mercan', '#d8452f'], ['Gül', '#c2185b'], ['Turuncu', '#d9730d'], ['Gece', '#2b3a55']];
let theme = Object.assign({acc: '#4f4fd0', mode: 'auto'}, store.get('theme', {}));
function applyTheme() {
  const r = document.documentElement;
  r.style.setProperty('--acc', theme.acc);
  r.classList.toggle('m-light', theme.mode === 'light');
  r.classList.toggle('m-dark', theme.mode === 'dark');
  $('#swatches').innerHTML = PALETTE.map(([n, c]) => `<button type="button" data-acc="${c}" aria-pressed="${c === theme.acc}" title="${n}" aria-label="${n}" style="background:${c}"><i class="fa-solid fa-check"></i></button>`).join('');
  document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === theme.mode));
  let meta = document.querySelector('meta[name=theme-color]');
  if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.append(meta); }
  meta.content = theme.acc;
}
$('#swatches').addEventListener('click', ev => { const b = ev.target.closest('[data-acc]'); if (b) { theme.acc = b.dataset.acc; store.set('theme', theme); applyTheme(); } });
$('#modes').addEventListener('click', ev => { const b = ev.target.closest('[data-v]'); if (b) { theme.mode = b.dataset.v; store.set('theme', theme); applyTheme(); } });
document.querySelectorAll('.themeBtn').forEach(b => b.addEventListener('click', () => {
  const p = $('#themePanel'); p.hidden = !p.hidden;
  document.querySelectorAll('.themeBtn').forEach(x => x.setAttribute('aria-expanded', !p.hidden));
  if (!p.hidden) p.scrollIntoView({behavior: 'smooth', block: 'nearest'});
}));
applyTheme();

const ICONS = {YKS: 'fa-graduation-cap', KPSS: 'fa-briefcase', ALES: 'fa-flask', YDS: 'fa-language', DGS: 'fa-stairs', 'MSÜ': 'fa-shield-halved', 'TUS/DUS': 'fa-stethoscope', 'Diğer': 'fa-building-columns', 'Benim': 'fa-star'};
const CATS = ['YKS', 'KPSS', 'ALES', 'YDS', 'DGS', 'MSÜ', 'TUS/DUS', 'Diğer'];
const COLORS = {YKS: '#5b5bd6', KPSS: '#0e9f6e', ALES: '#e07a1f', YDS: '#0891b2', DGS: '#d9467a', 'MSÜ': '#4d7c0f', 'TUS/DUS': '#b91c1c', 'Diğer': '#64748b', 'Benim': '#e8432f'};
function category(e) {
  if (e.user) return 'Benim';
  const n = ((e.shortName || '') + ' ' + e.name).toLocaleUpperCase('tr-TR');
  if (n.includes('YKS')) return 'YKS';
  if (n.includes('KPSS')) return 'KPSS';
  if (n.includes('ALES')) return 'ALES';
  if (n.includes('YDS') || n.includes('YÖKDİL')) return 'YDS';
  if (n.includes('DGS')) return 'DGS';
  if (n.includes('MSÜ')) return 'MSÜ';
  if (/\b(TUS|DUS|YDUS|EUS|STS)\b/.test(n)) return 'TUS/DUS';
  return 'Diğer';
}
const isPopular = e => e.user || (!['Diğer', 'TUS/DUS'].includes(e.cat) && !e.name.startsWith('e-'));

const raw = SINAV_VERISI;
const d = v => v ? new Date(v) : null;
const official = raw.exams.map(e => ({...e, date: d(e.date), aS: d(e.applicationStart), aE: d(e.applicationEnd), res: d(e.resultDate)}));
official.forEach(e => e.cat = category(e));
$('#genDate').textContent = fShort.format(new Date(raw.generatedAt));

let userExams = store.get('user', []);
let pinned = store.get('pinned', null);
let filter = 'Popüler', query = '', shown = 24;

function all() {
  const mine = userExams.map(u => ({...u, user: true, date: new Date(u.date), cat: 'Benim'}));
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
const cdHTML = (e, cls = '') => `<div class="cd ${cls}" data-t="${e.date.getTime()}"><div><b>0</b><span>gün</span></div><div><b>00</b><span>saat</span></div><div><b>00</b><span>dakika</span></div><div><b>00</b><span>saniye</span></div></div>`;
function daysChip(e) {
  const c = COLORS[e.cat];
  return `<span class="dl" data-d="${e.date.getTime()}" style="background:${c}22;color:${c}"><b></b><small></small></span>`;
}

/* geri sayımları her saniye güncelle */
function tick() {
  const now = Date.now();
  document.querySelectorAll('.cd[data-t]').forEach(el => {
    const p = parts(+el.dataset.t - now), bs = el.querySelectorAll('b');
    bs[0].textContent = nf.format(p[0]);
    for (let i = 1; i < 4; i++) bs[i].textContent = pad(p[i]);
  });
  document.querySelectorAll('.dl[data-d]').forEach(el => {
    const left = +el.dataset.d - now, [dd, h, m, s] = parts(left);
    el.children[0].textContent = left <= 0 ? '✓' : dd >= 1 ? nf.format(dd) : `${pad(h)}:${pad(m)}:${pad(s)}`;
    el.children[1].textContent = left <= 0 ? 'bugün' : dd >= 1 ? 'gün' : 'kaldı';
  });
  const t = target();
  if (t) {
    const p = Math.min(1, Math.max(0, 1 - (t.date - now) / (365 * 864e5)));
    $('#heroBar').style.width = (p * 100).toFixed(2) + '%';
    $('#heroProg').textContent = `Hazırlık yılı: %${(p * 100).toFixed(1).replace('.', ',')} tamamlandı`;
  }
}

function renderHero() {
  const t = target();
  if (!t) { $('#heroName').textContent = 'Yaklaşan sınav yok'; return; }
  $('#heroName').textContent = t.name;
  $('#heroWhen').textContent = whenText(t);
  $('#heroCat').textContent = t.cat === 'Benim' ? '· kendi sınavın' : '· ' + t.cat;
  $('#heroCd').dataset.t = t.date.getTime();
  const up = upcoming().filter(isPopular);
  if (!up.includes(t)) up.unshift(t);
  $('#pick').innerHTML = up.map(e => `<option value="${esc(e.id)}"${e.id === t.id ? ' selected' : ''}>${esc(e.name)} · ${esc(fShort.format(e.date))}</option>`).join('');
}

function renderChips() {
  const up = upcoming();
  const cats = ['Popüler', 'Tümü', ...(userExams.length ? ['Benim'] : []), ...CATS.filter(c => up.some(e => e.cat === c))];
  if (!cats.includes(filter)) filter = 'Popüler';
  $('#chips').innerHTML = cats.map(c => `<button class="chip" type="button" data-c="${esc(c)}" aria-pressed="${c === filter}">${c === 'Benim' ? 'Benim sınavlarım' : esc(c)}</button>`).join('');
}

function renderList() {
  const q = query.trim().toLocaleLowerCase('tr-TR');
  let list = upcoming();
  if (filter === 'Popüler') list = list.filter(isPopular);
  else if (filter !== 'Tümü') list = list.filter(e => e.cat === filter);
  if (q) list = list.filter(e => e.name.toLocaleLowerCase('tr-TR').includes(q));
  const tId = target()?.id;
  $('#list').innerHTML = list.length ? list.slice(0, shown).map(e => {
    const c = COLORS[e.cat];
    return `<button class="ex" type="button" data-id="${esc(e.id)}"><span class="av" style="background:${c}22;color:${c};font-size:20px"><i class="fa-solid ${ICONS[e.cat]}"></i></span><span class="t"><strong>${esc(e.name)}${e.id === tId ? ' <i class="fa-solid fa-thumbtack" style="color:' + c + '" title="Hedef sınav"></i>' : ''}</strong><small>${esc(fLong.format(e.date))}</small></span>${daysChip(e)}</button>`;
  }).join('') : '<div class="empty">Bu filtrede yaklaşan sınav yok.</div>';
  $('#moreBtn').hidden = list.length <= shown;
  $('#moreBtn').textContent = `Daha fazla göster (${list.length - shown})`;
  $('#srcLine').textContent = `${nf.format(list.length)} sınav · kaynak: ÖSYM sınav takvimi`;
  tick();
}
function renderAll() { renderHero(); renderChips(); renderList(); tick(); }

/* detay penceresi */
const dlg = $('#dlg');
function openDetail(id) {
  const e = all().find(x => x.id === id);
  if (!e) return;
  const now = Date.now(), left = Math.max(0, e.date - now), c = COLORS[e.cat];
  let sat = 0;
  for (let t = new Date(); t < e.date; t = new Date(t.getTime() + 864e5)) if (t.getDay() === 6) sat++;
  const days = Math.floor(left / 864e5);
  const steps = [['Başvuru başlangıcı', e.aS], ['Başvuru bitişi', e.aE], ['Sınav günü', e.date], ['Sonuç açıklama', e.res]].filter(s => s[1]);
  let note = '';
  if (e.aS && e.aE) {
    if (now < e.aS) note = `<div class="note"><i class="fa-solid fa-bullhorn" style="margin-inline-end:8px"></i>Başvurular ${Math.ceil((e.aS - now) / 864e5)} gün sonra başlıyor (${esc(fShort.format(e.aS))}).</div>`;
    else if (now < e.aE) note = `<div class="note hot"><i class="fa-solid fa-bell" style="margin-inline-end:8px"></i>Başvurular açık! Son ${Math.ceil((e.aE - now) / 864e5)} gün.</div>`;
    else note = `<div class="note"><i class="fa-solid fa-circle-check" style="margin-inline-end:8px"></i>Başvuru dönemi sona erdi.</div>`;
  }
  dlg.innerHTML = `<div class="dh" style="background:${c}"><h3 id="dName">${esc(e.name)}</h3><p>${esc(whenText(e))}</p>${cdHTML(e)}</div>
  <div class="db">
    <div class="fg">
      <div><i class="fa-solid fa-hourglass-half"></i><b>${nf.format(Math.floor(left / 36e5))}</b><small>saat kaldı</small></div>
      <div><i class="fa-solid fa-calendar-week"></i><b>${nf.format(Math.floor(days / 7))}</b><small>hafta kaldı</small></div>
      <div><i class="fa-solid fa-couch"></i><b>${nf.format(sat)}</b><small>hafta sonu kaldı</small></div>
      <div><i class="fa-solid fa-book-open-reader"></i><b>${nf.format(days * 4)}</b><small>saat çalışma, günde 4 saatle</small></div>
    </div>
    ${note}
    ${steps.length > 1 ? `<div class="tl">${steps.map(s => `<div><i class="${s[1] < now ? 'done' : ''}"></i><span>${s[0]}</span><strong>${esc(fShort.format(s[1]))}</strong></div>`).join('')}</div>` : ''}
    <div class="row">
      <button class="btn" type="button" data-act="pin"><i class="fa-solid fa-thumbtack"></i>${e.id === target()?.id ? 'Hedef sınavın' : 'Hedef sınav yap'}</button>
      <button class="btn soft" type="button" data-act="copy"><i class="fa-regular fa-copy"></i>Kalan günü kopyala</button>
      ${e.user ? '<button class="btn soft" type="button" data-act="del"><i class="fa-regular fa-trash-can"></i>Sil</button>' : ''}
      <button class="btn ghost" type="button" data-act="close" style="margin-inline-start:auto"><i class="fa-solid fa-xmark"></i>Kapat</button>
    </div>
    <p class="fine" data-out></p>
    ${e.user ? '' : '<p class="fine">Tarihler ÖSYM takviminden alınmıştır; kesin bilgi için osym.gov.tr adresini kontrol edin.</p>'}
  </div>`;
  dlg.dataset.id = id;
  tick();
  if (!dlg.open) dlg.showModal();
}
async function copyLeft(e, out) {
  const days = Math.max(0, Math.floor((e.date - Date.now()) / 864e5));
  const text = `${e.name} sınavına ${days} gün kaldı! (${fLong.format(e.date)})`;
  try { await navigator.clipboard.writeText(text); out.textContent = 'Kopyalandı: ' + text; }
  catch { out.textContent = text; }
}
dlg.addEventListener('click', ev => {
  if (ev.target === dlg) return dlg.close();
  const act = ev.target.closest('[data-act]')?.dataset.act;
  const e = all().find(x => x.id === dlg.dataset.id);
  if (!act || !e) return;
  if (act === 'close') dlg.close();
  if (act === 'pin') { pinned = e.id; store.set('pinned', pinned); renderAll(); openDetail(e.id); }
  if (act === 'copy') copyLeft(e, dlg.querySelector('[data-out]'));
  if (act === 'del') {
    userExams = userExams.filter(u => u.id !== e.id); store.set('user', userExams);
    if (pinned === e.id) { pinned = null; store.set('pinned', null); }
    dlg.close(); renderAll();
  }
});

$('#chips').addEventListener('click', ev => {
  const b = ev.target.closest('[data-c]'); if (!b) return;
  filter = b.dataset.c; shown = 24; renderChips(); renderList();
});
$('#q').addEventListener('input', ev => { query = ev.target.value; shown = 24; renderList(); });
$('#list').addEventListener('click', ev => { const b = ev.target.closest('[data-id]'); if (b) openDetail(b.dataset.id); });
$('#moreBtn').addEventListener('click', () => { shown += 24; renderList(); });
$('#pick').addEventListener('change', ev => { pinned = ev.target.value; store.set('pinned', pinned); renderAll(); });
$('#heroOpen').addEventListener('click', () => { const t = target(); if (t) openDetail(t.id); });
$('#heroCopy').addEventListener('click', ev => {
  const t = target(); if (!t) return;
  const b = ev.currentTarget.querySelector('span'), old = b.textContent;
  const days = Math.max(0, Math.floor((t.date - Date.now()) / 864e5));
  navigator.clipboard.writeText(`${t.name} sınavına ${days} gün kaldı! (${fLong.format(t.date)})`)
    .then(() => { b.textContent = 'Kopyalandı ✓'; setTimeout(() => b.textContent = old, 1800); })
    .catch(() => { b.textContent = 'Kopyalanamadı'; setTimeout(() => b.textContent = old, 1800); });
});

const addForm = $('#addForm');
$('#addDate').min = new Date().toLocaleDateString('sv-SE');
addForm.addEventListener('submit', ev => {
  ev.preventDefault();
  const name = $('#addName').value.trim(), day = $('#addDate').value, time = $('#addTime').value || '10:15';
  if (!name || !day) return;
  const date = new Date(`${day}T${time}:00+03:00`);
  if (date <= new Date()) { $('#addDate').setCustomValidity('Gelecekte bir tarih seç'); $('#addDate').reportValidity(); return; }
  const id = 'user-' + Date.now();
  userExams.push({id, name, date: date.toISOString()}); store.set('user', userExams);
  pinned = id; store.set('pinned', pinned);
  addForm.reset(); $('#addTime').value = '10:15';
  filter = 'Benim'; renderAll();
  document.getElementById('sayac').scrollIntoView({behavior: 'smooth'});
});
$('#addDate').addEventListener('input', ev => ev.target.setCustomValidity(''));

/* ---------- zamanlayıcı ---------- */
const S = Object.assign({work: 25, short: 5, long: 15, rounds: 4, goal: 240}, store.get('settings', {}));
let stats = store.get('stats', {});
let T = Object.assign({mode: 'pomo', phase: 'work', done: 0, acc: 0, since: null, cdMin: 45, finished: false}, store.get('timer', {}));
let loop = null, audio = null;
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
  try {
    if (!audio) return;
    [0, 0.35, 0.7].forEach(off => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.25, audio.currentTime + off); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + off + 0.3);
      o.start(audio.currentTime + off); o.stop(audio.currentTime + off + 0.3);
    });
  } catch {}
}
function start() {
  if (T.since) return;
  if (T.finished) { T.acc = 0; T.finished = false; }
  try { audio = audio || new AudioContext(); audio.resume(); } catch {}
  T.since = Date.now(); $('#msg').textContent = ''; run(); saveTimer();
}
function pause() { if (!T.since) return; T.acc = elapsed(); T.since = null; stopLoop(); saveTimer(); renderTimer(); }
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
    if (T.mode === 'pomo') {
      const wasWork = T.phase === 'work';
      advance(true);
      $('#msg').textContent = wasWork ? (T.phase === 'long' ? 'Harika! Uzun mola zamanı.' : 'Güzel iş! Kısa bir mola ver.') : 'Mola bitti, odaklanma zamanı.';
      if (wasWork) { T.since = Date.now(); run(); }
    } else { T.acc = tot; T.finished = true; $('#msg').textContent = 'Süre doldu! Tebrikler.'; }
    saveTimer();
  }
  renderTimer();
}
function reset() { if (study() && !T.finished) addStudy(elapsed()); T.since = null; T.acc = 0; T.finished = false; stopLoop(); saveTimer(); renderTimer(); }
function setMode(m) { if (m === T.mode) return; reset(); T.mode = m; T.phase = 'work'; saveTimer(); renderTimer(); }

function renderTimer() {
  const tot = total(), el = elapsed();
  const shown = tot ? Math.max(0, tot - el) : el;
  const prog = tot ? Math.min(1, el / tot) : (el % 60000) / 60000;
  $('#clock').textContent = fmtClock(shown);
  $('#ringVal').style.strokeDashoffset = C * (1 - prog);
  $('#ring').classList.toggle('brk', T.mode === 'pomo' && T.phase !== 'work');
  $('#phase').textContent = T.mode === 'sw' ? 'Kronometre' : T.mode === 'cd' ? 'Odak süresi' : {work: 'Odaklan', short: 'Kısa mola', long: 'Uzun mola'}[T.phase];
  const filled = T.mode === 'pomo' ? (T.phase === 'long' && T.done ? S.rounds : T.done % S.rounds) : 0;
  $('#dots').innerHTML = T.mode === 'pomo' ? Array.from({length: S.rounds}, (_, i) => `<i class="${i < filled ? 'on' : ''}"></i>`).join('') : '';
  document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === T.mode));
  $('#toggleIco').className = 'fa-solid ' + (T.since ? 'fa-pause' : 'fa-play');
  $('#toggle').setAttribute('aria-label', T.since ? 'Duraklat' : 'Başlat');
  $('#reset').disabled = el === 0;
  $('#skip').hidden = T.mode !== 'pomo';
  $('#presets').hidden = T.mode !== 'cd';
  if (T.mode === 'cd') $('#presets').innerHTML = [15, 30, 45, 60, 90, 135, 165].map(m => `<button class="chip" type="button" data-m="${m}" aria-pressed="${T.cdMin === m}">${m === 135 ? 'TYT 135 dk' : m === 165 ? 'AYT 165 dk' : m + ' dk'}</button>`).join('');
  document.title = T.since ? `${fmtClock(shown)} · Sınav Sayacı` : 'Sınav Sayacı';
}
function renderStats() {
  const now = new Date(), today = stats[dayKey(now)] || 0, goal = S.goal * 60;
  $('#today').textContent = fmtStudy(today);
  $('#goalBar').style.width = Math.min(100, today / goal * 100) + '%';
  $('#goalTxt').textContent = fmtStudy(goal);
  $('#totalTxt').textContent = fmtStudy(Object.values(stats).reduce((a, b) => a + b, 0));
  let streak = 0, dt = new Date();
  if ((stats[dayKey(dt)] || 0) < 60) dt.setDate(dt.getDate() - 1);
  while ((stats[dayKey(dt)] || 0) >= 60) { streak++; dt.setDate(dt.getDate() - 1); }
  $('#streak').textContent = `${streak} gün seri`;
  const days = Array.from({length: 7}, (_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return x; });
  const max = Math.max(goal, ...days.map(x => stats[dayKey(x)] || 0));
  $('#week').innerHTML = days.map(x => {
    const v = stats[dayKey(x)] || 0;
    return `<div><small>${v >= 60 ? esc(fmtStudy(v)) : ''}</small><span class="b${v >= goal ? ' hit' : ''}" style="height:${(v / max * 80).toFixed(1)}%"></span><span>${esc(fDay.format(x))}</span></div>`;
  }).join('');
}

$('#toggle').addEventListener('click', () => T.since ? pause() : start());
$('#reset').addEventListener('click', reset);
$('#skip').addEventListener('click', () => { if (study() && !T.finished) addStudy(elapsed()); T.since = null; stopLoop(); advance(false); saveTimer(); renderTimer(); });
document.querySelector('.seg').addEventListener('click', ev => { const b = ev.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
$('#presets').addEventListener('click', ev => { const b = ev.target.closest('[data-m]'); if (b) { reset(); T.cdMin = +b.dataset.m; saveTimer(); renderTimer(); } });

const fields = {sWork: 'work', sShort: 'short', sLong: 'long', sRounds: 'rounds'};
for (const [id, k] of Object.entries(fields)) {
  const inp = document.getElementById(id); inp.value = S[k];
  inp.addEventListener('change', () => { const v = Math.round(+inp.value); if (v >= +inp.min && v <= +inp.max) { S[k] = v; store.set('settings', S); renderTimer(); } else inp.value = S[k]; });
}
$('#sGoal').value = S.goal / 60;
$('#sGoal').addEventListener('change', ev => { const v = Math.round(+ev.target.value); if (v >= 1 && v <= 14) { S.goal = v * 60; store.set('settings', S); renderStats(); } else ev.target.value = S.goal / 60; });

/* başlat */
renderAll(); renderTimer(); renderStats();
if (T.since) run();
setInterval(tick, 1000);
}
