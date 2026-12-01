# Projekti tööreeglid

## Issue'd ja vastuvõtukriteeriumid

- Enne töö alustamist loo või leia GitHubi issue. Kirjelda probleemi või soovitud tulemust ning lisa kontrollitavad vastuvõtukriteeriumid.
- Hoia issue ulatus väike ja selge. Kriteeriumid kirjuta punktidena nii, et igaüht saab töö lõpus eraldi kontrollida.
- Seo töö haru ja commit issue numbriga, kui number on olemas.

## Pealkirjad ja veateated

- Kirjuta issue ja funktsiooni pealkirjad Connextra kujul: „As a [kasutaja], I want [soov], so that [kasu].“ Eesti keeles võib kasutada kuju „Kasutajana tahan [soovi], et [kasu].“
- Veateade ütleb lihtsalt, mis sisendiga on probleem ja kuidas seda parandada. Võimaluse korral näita lubatud vahemikku või oodatud kuju. Ära näita tehnilist jälge ega süüdista kasutajat.

## Duplikaatide kontroll

- Enne issue loomist otsi avatud ja suletud issue'dest sama märksõna ning vaata seotud pull request'e ja olemasolevat koodi.
- Kui sama töö on juba kirjas, täienda olemasolevat issue't või lisa sinna vajalik info; ära loo duplikaati.

## Tööharud ja ühendamine

- Tee iga muudatus eraldi tööharus, mis lähtub ajakohasest `main`-harust. Ära arenda otse `main`-harus.
- Pärast vastuvõtukriteeriumide täitmist saada muudatused ülevaatuseks. Ära ühenda ega sulge issue't enne kinnitust.
- Kinnituse järel ühenda tööharu `main`-harusse ühe commit'ina (squash), seejärel saada `main` GitHubi (`push`), sulge seotud issue ning kustuta tööharu nii lokaalselt kui ka GitHubist.
- Kontrolli enne ühendamist, et tööharu sisaldab ainult selle issue muudatusi ja `main` on ajakohane.
