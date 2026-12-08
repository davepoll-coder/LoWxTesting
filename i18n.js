// LoWx site languages: English (default), German, Simplified Chinese, Turkish, Swedish, French, Finnish.
// Adds a language dropdown to the navigation bar and translates the site's own wording.
// Posts, announcements and names written by members are never changed.
(function () {
  const LANGS = {
    en: 'English',
    de: 'Deutsch',
    zh: '简体中文',
    tr: 'Türkçe',
    sv: 'Svenska',
    fr: 'Français',
    fi: 'Suomi'
  };
  const ORDER = ['tr', 'sv', 'fr', 'fi'];

  // [English, Turkish, Swedish, French, Finnish]
  const WORDS = [
    // Navigation
    ["Home", "Ana Sayfa", "Hem", "Accueil", "Etusivu"],
    ["Train", "Tren", "Tåg", "Train", "Juna"],
    ["Message Board", "Mesaj Panosu", "Meddelandetavla", "Panneau de messages", "Viestitaulu"],
    ["Power", "Güç", "Kraft", "Puissance", "Voima"],
    ["Manage", "Yönet", "Hantera", "Gérer", "Hallinta"],
    ["Storm Attendance", "Fırtına Katılımı", "Stormnärvaro", "Présence aux tempêtes", "Myrskyosallistuminen"],
    ["SVS Scores", "SVS Puanları", "SVS-poäng", "Scores SVS", "SVS-pisteet"],
    ["Action Log", "İşlem Günlüğü", "Åtgärdslogg", "Journal des actions", "Toimintaloki"],
    ["Admin Login", "Yönetici Girişi", "Admininloggning", "Connexion admin", "Ylläpitäjän kirjautuminen"],

    // Login and access messages
    ["Enter the alliance password to continue.", "Devam etmek için ittifak şifresini girin.", "Ange alliansens lösenord för att fortsätta.", "Saisissez le mot de passe de l'alliance pour continuer.", "Anna allianssin salasana jatkaaksesi."],
    ["Password", "Şifre", "Lösenord", "Mot de passe", "Salasana"],
    ["Enter", "Giriş", "Gå in", "Entrer", "Sisään"],
    ["Wrong password.", "Yanlış şifre.", "Fel lösenord.", "Mot de passe incorrect.", "Väärä salasana."],
    ["Please log in", "Lütfen giriş yapın", "Vänligen logga in", "Veuillez vous connecter", "Kirjaudu sisään"],
    ["You must log in to view this page.", "Bu sayfayı görüntülemek için giriş yapmalısınız.", "Du måste logga in för att se den här sidan.", "Vous devez vous connecter pour voir cette page.", "Sinun on kirjauduttava sisään nähdäksesi tämän sivun."],
    ["Leaders only", "Yalnızca liderler", "Endast ledare", "Réservé aux dirigeants", "Vain johtajille"],
    ["This page is for R4 and R5 leaders. Sign in through Admin Login with your in-game name.", "Bu sayfa R4 ve R5 liderleri içindir. Oyun içi adınızla Yönetici Girişi üzerinden giriş yapın.", "Den här sidan är för R4- och R5-ledare. Logga in via Admininloggning med ditt spelnamn.", "Cette page est réservée aux dirigeants R4 et R5. Connectez-vous via Connexion admin avec votre pseudo en jeu.", "Tämä sivu on R4- ja R5-johtajille. Kirjaudu ylläpitäjän kirjautumisen kautta pelinimelläsi."],
    ["Go to login", "Girişe git", "Gå till inloggning", "Aller à la connexion", "Siirry kirjautumiseen"],
    ["R4 or R5 leader?", "R4 veya R5 lideri misiniz?", "R4- eller R5-ledare?", "Dirigeant R4 ou R5 ?", "R4- tai R5-johtaja?"],
    ["Use Admin Login", "Yönetici Girişi'ni kullanın", "Använd Admininloggning", "Utilisez Connexion admin", "Käytä ylläpitäjän kirjautumista"],
    ["For R4 and R5 leaders. Sign in with your in-game name and your own password.", "R4 ve R5 liderleri içindir. Oyun içi adınız ve kendi şifrenizle giriş yapın.", "För R4- och R5-ledare. Logga in med ditt spelnamn och ditt eget lösenord.", "Pour les dirigeants R4 et R5. Connectez-vous avec votre pseudo en jeu et votre propre mot de passe.", "R4- ja R5-johtajille. Kirjaudu pelinimelläsi ja omalla salasanallasi."],
    ["In-game name", "Oyun içi ad", "Spelnamn", "Pseudo en jeu", "Pelinimi"],
    ["Sign in", "Giriş yap", "Logga in", "Se connecter", "Kirjaudu"],
    ["Sign out", "Çıkış yap", "Logga ut", "Se déconnecter", "Kirjaudu ulos"],
    ["Wrong username or password.", "Yanlış kullanıcı adı veya şifre.", "Fel användarnamn eller lösenord.", "Nom d'utilisateur ou mot de passe incorrect.", "Väärä käyttäjänimi tai salasana."],
    ["Not allowed, or something went wrong.", "İzin verilmedi veya bir şeyler ters gitti.", "Inte tillåtet, eller så gick något fel.", "Non autorisé, ou une erreur s'est produite.", "Ei sallittu tai jokin meni pieleen."],

    // Home
    ["Announcements", "Duyurular", "Meddelanden", "Annonces", "Tiedotteet"],
    ["Show older announcements", "Eski duyuruları göster", "Visa äldre meddelanden", "Afficher les anciennes annonces", "Näytä vanhemmat tiedotteet"],
    ["Today's Train", "Bugünün Treni", "Dagens tåg", "Train du jour", "Päivän juna"],
    ["Frozen out next week (R4 and R5 only)", "Gelecek hafta dışlananlar (yalnızca R4 ve R5)", "Utfrysta nästa vecka (endast R4 och R5)", "Exclus la semaine prochaine (R4 et R5 uniquement)", "Ensi viikolla ulkona (vain R4 ja R5)"],
    ["Upcoming Events", "Yaklaşan Etkinlikler", "Kommande evenemang", "Événements à venir", "Tulevat tapahtumat"],
    ["No announcements.", "Duyuru yok.", "Inga meddelanden.", "Aucune annonce.", "Ei tiedotteita."],
    ["No events.", "Etkinlik yok.", "Inga evenemang.", "Aucun événement.", "Ei tapahtumia."],
    ["Train 1 conductor:", "Tren 1 kondüktörü:", "Tåg 1 konduktör:", "Chef du train 1 :", "Junan 1 konduktööri:"],
    ["Train 2 conductor:", "Tren 2 kondüktörü:", "Tåg 2 konduktör:", "Chef du train 2 :", "Junan 2 konduktööri:"],
    ["No train lineup set for today yet.", "Bugün için tren kadrosu henüz belirlenmedi.", "Ingen tåguppställning är satt för idag än.", "Aucune composition de train n'est définie pour aujourd'hui.", "Tämän päivän junalle ei ole vielä asetettu kokoonpanoa."],
    ["Nobody is frozen out.", "Kimse dışlanmadı.", "Ingen är utfryst.", "Personne n'est exclu.", "Kukaan ei ole ulkona."],

    // Train page
    ["Train lineup", "Tren kadrosu", "Tåguppställning", "Composition du train", "Junan kokoonpano"],
    ["Set the lineup for this date", "Bu tarih için kadroyu belirle", "Ställ in uppställningen för det här datumet", "Définir la composition pour cette date", "Aseta kokoonpano tälle päivälle"],
    ["Train 1 conductor", "Tren 1 kondüktörü", "Tåg 1 konduktör", "Chef du train 1", "Junan 1 konduktööri"],
    ["Train 2 conductor", "Tren 2 kondüktörü", "Tåg 2 konduktör", "Chef du train 2", "Junan 2 konduktööri"],
    ["Save lineup", "Kadroyu kaydet", "Spara uppställning", "Enregistrer la composition", "Tallenna kokoonpano"],
    ["Member list", "Üye listesi", "Medlemslista", "Liste des membres", "Jäsenluettelo"],
    ["New member name", "Yeni üye adı", "Nytt medlemsnamn", "Nom du nouveau membre", "Uuden jäsenen nimi"],
    ["Add", "Ekle", "Lägg till", "Ajouter", "Lisää"],
    ["Remove selected", "Seçileni kaldır", "Ta bort vald", "Supprimer la sélection", "Poista valittu"],
    ["No lineup set for this date.", "Bu tarih için kadro belirlenmedi.", "Ingen uppställning är satt för det här datumet.", "Aucune composition définie pour cette date.", "Tälle päivälle ei ole asetettu kokoonpanoa."],
    ["Choose a date and all four names.", "Bir tarih ve dört ismi de seçin.", "Välj ett datum och alla fyra namn.", "Choisissez une date et les quatre noms.", "Valitse päivämäärä ja kaikki neljä nimeä."],
    ["Lineup saved.", "Kadro kaydedildi.", "Uppställningen sparad.", "Composition enregistrée.", "Kokoonpano tallennettu."],
    ["Choose a name", "Bir isim seçin", "Välj ett namn", "Choisissez un nom", "Valitse nimi"],

    // Power page
    ["Submit your power", "Gücünüzü gönderin", "Skicka in din kraft", "Envoyez votre puissance", "Lähetä voimasi"],
    ["Alliance power", "İttifak gücü", "Alliansens kraft", "Puissance de l'alliance", "Allianssin voima"],
    ["T1 power, e.g. 65.65", "T1 gücü, örn. 65.65", "T1-kraft, t.ex. 65.65", "Puissance T1, ex. 65.65", "T1-voima, esim. 65.65"],
    ["T2 power", "T2 gücü", "T2-kraft", "Puissance T2", "T2-voima"],
    ["T3 power", "T3 gücü", "T3-kraft", "Puissance T3", "T3-voima"],
    ["T4 power (optional)", "T4 gücü (isteğe bağlı)", "T4-kraft (valfritt)", "Puissance T4 (facultatif)", "T4-voima (valinnainen)"],
    ["T4 (optional)", "T4 (isteğe bağlı)", "T4 (valfritt)", "T4 (facultatif)", "T4 (valinnainen)"],
    ["Total Hero Power, e.g. 203.2", "Toplam Kahraman Gücü, örn. 203.2", "Total hjältekraft, t.ex. 203.2", "Puissance totale des héros, ex. 203.2", "Sankarien kokonaisvoima, esim. 203.2"],
    ["Submit", "Gönder", "Skicka in", "Envoyer", "Lähetä"],
    ["Member", "Üye", "Medlem", "Membre", "Jäsen"],
    ["Please fill in the name, T1 to T3 and Total Hero Power.", "Lütfen adı, T1–T3'ü ve Toplam Kahraman Gücünü doldurun.", "Fyll i namn, T1 till T3 och total hjältekraft.", "Veuillez renseigner le nom, T1 à T3 et la puissance totale des héros.", "Täytä nimi, T1–T3 ja sankarien kokonaisvoima."],
    ["Power must be a number, like 65.65.", "Güç bir sayı olmalıdır, örn. 65.65.", "Kraften måste vara ett tal, till exempel 65.65.", "La puissance doit être un nombre, comme 65.65.", "Voiman on oltava numero, esimerkiksi 65.65."],
    ["Power submitted.", "Güç gönderildi.", "Kraften inskickad.", "Puissance envoyée.", "Voima lähetetty."],

    // Message board
    ["Write a message", "Bir mesaj yazın", "Skriv ett meddelande", "Écrivez un message", "Kirjoita viesti"],
    ["Post", "Paylaş", "Publicera", "Publier", "Julkaise"],
    ["No messages yet.", "Henüz mesaj yok.", "Inga meddelanden än.", "Aucun message pour le moment.", "Ei vielä viestejä."],
    ["Choose your name and write a message.", "İsminizi seçin ve bir mesaj yazın.", "Välj ditt namn och skriv ett meddelande.", "Choisissez votre nom et écrivez un message.", "Valitse nimesi ja kirjoita viesti."],

    // Manage page
    ["Post an announcement", "Duyuru yayınla", "Publicera ett meddelande", "Publier une annonce", "Julkaise tiedote"],
    ["Title", "Başlık", "Rubrik", "Titre", "Otsikko"],
    ["Announcement text", "Duyuru metni", "Meddelandetext", "Texte de l'annonce", "Tiedotteen teksti"],
    ["End date (optional)", "Bitiş tarihi (isteğe bağlı)", "Slutdatum (valfritt)", "Date de fin (facultatif)", "Päättymispäivä (valinnainen)"],
    ["Post announcement", "Duyuruyu yayınla", "Publicera meddelande", "Publier l'annonce", "Julkaise tiedote"],
    ["Add an event", "Etkinlik ekle", "Lägg till ett evenemang", "Ajouter un événement", "Lisää tapahtuma"],
    ["Event title", "Etkinlik başlığı", "Evenemangets rubrik", "Titre de l'événement", "Tapahtuman otsikko"],
    ["Details", "Ayrıntılar", "Detaljer", "Détails", "Tiedot"],
    ["Add event", "Etkinliği ekle", "Lägg till evenemang", "Ajouter l'événement", "Lisää tapahtuma"],
    ["Change my password", "Şifremi değiştir", "Ändra mitt lösenord", "Changer mon mot de passe", "Vaihda salasanani"],
    ["New password", "Yeni şifre", "Nytt lösenord", "Nouveau mot de passe", "Uusi salasana"],
    ["Owner tools (R5 only)", "Sahip araçları (yalnızca R5)", "Ägarverktyg (endast R5)", "Outils du propriétaire (R5 uniquement)", "Omistajan työkalut (vain R5)"],
    ["Change the member password", "Üye şifresini değiştir", "Ändra medlemslösenordet", "Changer le mot de passe des membres", "Vaihda jäsenten salasana"],
    ["New member password", "Yeni üye şifresi", "Nytt medlemslösenord", "Nouveau mot de passe des membres", "Uusi jäsensalasana"],
    ["Change member password", "Üye şifresini değiştir", "Ändra medlemslösenord", "Changer le mot de passe des membres", "Vaihda jäsensalasana"],
    ["Change a leader password", "Lider şifresini değiştir", "Ändra en ledares lösenord", "Changer le mot de passe d'un dirigeant", "Vaihda johtajan salasana"],
    ["Leader in-game name", "Lider oyun içi adı", "Ledarens spelnamn", "Pseudo en jeu du dirigeant", "Johtajan pelinimi"],
    ["New leader password", "Yeni lider şifresi", "Nytt ledarlösenord", "Nouveau mot de passe du dirigeant", "Johtajan uusi salasana"],
    ["Change leader password", "Lider şifresini değiştir", "Ändra ledarlösenord", "Changer le mot de passe du dirigeant", "Vaihda johtajan salasana"],
    ["Enter the leader in-game name.", "Liderin oyun içi adını girin.", "Ange ledarens spelnamn.", "Saisissez le pseudo en jeu du dirigeant.", "Anna johtajan pelinimi."],
    ["Leader password changed.", "Lider şifresi değiştirildi.", "Ledarlösenordet ändrat.", "Mot de passe du dirigeant modifié.", "Johtajan salasana vaihdettu."],
    ["Delete an entry", "Bir kaydı sil", "Ta bort en post", "Supprimer une entrée", "Poista merkintä"],
    ["Announcement", "Duyuru", "Meddelande", "Annonce", "Tiedote"],
    ["Event", "Etkinlik", "Evenemang", "Événement", "Tapahtuma"],
    ["Message", "Mesaj", "Meddelande", "Message", "Viesti"],
    ["Power entry", "Güç kaydı", "Kraftpost", "Entrée de puissance", "Voimamerkintä"],
    ["Entry number", "Kayıt numarası", "Postnummer", "Numéro d'entrée", "Merkinnän numero"],
    ["Delete", "Sil", "Ta bort", "Supprimer", "Poista"],
    ["Entry numbers can be seen in the Supabase table editor.", "Kayıt numaraları Supabase tablo düzenleyicisinde görülebilir.", "Postnummer syns i Supabases tabellredigerare.", "Les numéros d'entrée sont visibles dans l'éditeur de tables Supabase.", "Merkintänumerot näkyvät Supabasen taulueditorissa."],
    ["Add a title and some text.", "Bir başlık ve metin ekleyin.", "Lägg till en rubrik och lite text.", "Ajoutez un titre et du texte.", "Lisää otsikko ja tekstiä."],
    ["Announcement posted.", "Duyuru yayınlandı.", "Meddelandet publicerat.", "Annonce publiée.", "Tiedote julkaistu."],
    ["Add a title and a start time.", "Bir başlık ve başlangıç zamanı ekleyin.", "Lägg till en rubrik och en starttid.", "Ajoutez un titre et une heure de début.", "Lisää otsikko ja alkamisaika."],
    ["Event added.", "Etkinlik eklendi.", "Evenemanget tillagt.", "Événement ajouté.", "Tapahtuma lisätty."],
    ["Use at least 6 characters.", "En az 6 karakter kullanın.", "Använd minst 6 tecken.", "Utilisez au moins 6 caractères.", "Käytä vähintään 6 merkkiä."],
    ["Password changed.", "Şifre değiştirildi.", "Lösenordet ändrat.", "Mot de passe modifié.", "Salasana vaihdettu."],
    ["Use at least 8 characters.", "En az 8 karakter kullanın.", "Använd minst 8 tecken.", "Utilisez au moins 8 caractères.", "Käytä vähintään 8 merkkiä."],
    ["Could not change the password. Try signing in again first.", "Şifre değiştirilemedi. Önce tekrar giriş yapmayı deneyin.", "Kunde inte ändra lösenordet. Försök logga in igen först.", "Impossible de changer le mot de passe. Essayez d'abord de vous reconnecter.", "Salasanaa ei voitu vaihtaa. Yritä ensin kirjautua uudelleen."],
    ["Your password has been changed.", "Şifreniz değiştirildi.", "Ditt lösenord har ändrats.", "Votre mot de passe a été modifié.", "Salasanasi on vaihdettu."],
    ["Delete this entry for good?", "Bu kayıt kalıcı olarak silinsin mi?", "Ta bort den här posten permanent?", "Supprimer définitivement cette entrée ?", "Poistetaanko tämä merkintä pysyvästi?"],
    ["Deleted.", "Silindi.", "Borttagen.", "Supprimé.", "Poistettu."],

    // Storm attendance
    ["Storm attendance", "Fırtına katılımı", "Stormnärvaro", "Présence aux tempêtes", "Myrskyosallistuminen"],
    ["Reason (optional)", "Neden (isteğe bağlı)", "Orsak (valfritt)", "Raison (facultatif)", "Syy (valinnainen)"],
    ["Log absence", "Yokluğu kaydet", "Logga frånvaro", "Enregistrer l'absence", "Kirjaa poissaolo"],
    ["Current streaks of consecutive missed weeks", "Ardışık kaçırılan haftaların güncel serileri", "Aktuella serier av missade veckor i rad", "Séries actuelles de semaines manquées consécutives", "Peräkkäisten väliin jääneiden viikkojen nykyiset putket"],
    ["Storm", "Fırtına", "Storm", "Tempête", "Myrsky"],
    ["Weeks missed in a row", "Üst üste kaçırılan hafta", "Missade veckor i rad", "Semaines manquées d'affilée", "Peräkkäiset väliin jääneet viikot"],
    ["Last missed", "Son kaçırılan", "Senast missad", "Dernière absence", "Viimeksi poissa"],
    ["All logged absences", "Tüm kayıtlı devamsızlıklar", "Alla loggade frånvaron", "Toutes les absences enregistrées", "Kaikki kirjatut poissaolot"],
    ["Date", "Tarih", "Datum", "Date", "Päivämäärä"],
    ["Reason", "Neden", "Orsak", "Raison", "Syy"],
    ["Remove", "Kaldır", "Ta bort", "Supprimer", "Poista"],
    ["No current streaks.", "Güncel seri yok.", "Inga aktuella serier.", "Aucune série en cours.", "Ei nykyisiä putkia."],
    ["Nothing logged yet.", "Henüz kayıt yok.", "Inget loggat än.", "Rien d'enregistré pour le moment.", "Ei vielä kirjauksia."],
    ["Choose a date and a member.", "Bir tarih ve üye seçin.", "Välj ett datum och en medlem.", "Choisissez une date et un membre.", "Valitse päivämäärä ja jäsen."],
    ["Remove this entry?", "Bu kayıt kaldırılsın mı?", "Ta bort den här posten?", "Supprimer cette entrée ?", "Poistetaanko tämä merkintä?"],

    // SVS scores
    ["SVS daily scores", "SVS günlük puanları", "SVS dagliga poäng", "Scores quotidiens SVS", "SVS:n päivittäiset pisteet"],
    ["« Previous week", "« Önceki hafta", "« Föregående vecka", "« Semaine précédente", "« Edellinen viikko"],
    ["Next week »", "Sonraki hafta »", "Nästa vecka »", "Semaine suivante »", "Seuraava viikko »"],
    ["Enter scores", "Puan girin", "Ange poäng", "Saisir les scores", "Syötä pisteet"],
    ["Fill in any days you have. Blank days are left as they are, and saving a day again replaces its score.", "Elinizdeki günleri doldurun. Boş günler olduğu gibi kalır ve bir günü tekrar kaydetmek puanını değiştirir.", "Fyll i de dagar du har. Tomma dagar lämnas som de är, och om du sparar en dag igen ersätts dess poäng.", "Renseignez les jours dont vous disposez. Les jours vides restent inchangés, et enregistrer à nouveau un jour remplace son score.", "Täytä ne päivät, jotka sinulla on. Tyhjät päivät jätetään ennalleen, ja päivän tallentaminen uudelleen korvaa sen pisteet."],
    ["Save scores", "Puanları kaydet", "Spara poäng", "Enregistrer les scores", "Tallenna pisteet"],
    ["This week", "Bu hafta", "Den här veckan", "Cette semaine", "Tämä viikko"],
    ["Name", "Ad", "Namn", "Nom", "Nimi"],
    ["Mon", "Pzt", "Mån", "Lun", "Ma"],
    ["Tue", "Sal", "Tis", "Mar", "Ti"],
    ["Wed", "Çar", "Ons", "Mer", "Ke"],
    ["Thu", "Per", "Tors", "Jeu", "To"],
    ["Fri", "Cum", "Fre", "Ven", "Pe"],
    ["Sat", "Cmt", "Lör", "Sam", "La"],
    ["Sun", "Paz", "Sön", "Dim", "Su"],
    ["N/A", "Yok", "Saknas", "N/D", "Ei tietoa"],
    ["No scores entered for this week yet.", "Bu hafta için henüz puan girilmedi.", "Inga poäng har angetts för den här veckan än.", "Aucun score saisi pour cette semaine.", "Tälle viikolle ei ole vielä syötetty pisteitä."],
    ["Choose a name.", "Bir isim seçin.", "Välj ett namn.", "Choisissez un nom.", "Valitse nimi."],
    ["Scores must be numbers, like 1250000.", "Puanlar sayı olmalıdır, örn. 1250000.", "Poängen måste vara siffror, till exempel 1250000.", "Les scores doivent être des nombres, comme 1250000.", "Pisteiden on oltava numeroita, esimerkiksi 1250000."],
    ["Enter at least one score.", "En az bir puan girin.", "Ange minst en poäng.", "Saisissez au moins un score.", "Syötä vähintään yksi piste."],

    // Action log
    ["Action log", "İşlem günlüğü", "Åtgärdslogg", "Journal des actions", "Toimintaloki"],
    ["The latest 300 updates made by R4 and R5 leaders, newest first.", "R4 ve R5 liderlerinin yaptığı son 300 güncelleme, en yeniler önce.", "De senaste 300 uppdateringarna av R4- och R5-ledare, nyaste först.", "Les 300 dernières mises à jour des dirigeants R4 et R5, les plus récentes en premier.", "R4- ja R5-johtajien 300 viimeisintä päivitystä, uusimmat ensin."],
    ["When", "Zaman", "När", "Quand", "Milloin"],
    ["Who", "Kim", "Vem", "Qui", "Kuka"],
    ["Rank", "Rütbe", "Rang", "Rang", "Arvo"],
    ["Action", "İşlem", "Åtgärd", "Action", "Toiminto"],
    ["Posted announcement", "Duyuru yayınladı", "Publicerade meddelande", "A publié une annonce", "Julkaisi tiedotteen"],
    ["Added event", "Etkinlik ekledi", "Lade till evenemang", "A ajouté un événement", "Lisäsi tapahtuman"],
    ["Added member to list", "Listeye üye ekledi", "Lade till medlem i listan", "A ajouté un membre à la liste", "Lisäsi jäsenen luetteloon"],
    ["Removed member from list", "Listeden üye kaldırdı", "Tog bort medlem från listan", "A retiré un membre de la liste", "Poisti jäsenen luettelosta"],
    ["Logged storm absence", "Fırtına devamsızlığı kaydetti", "Loggade stormfrånvaro", "A enregistré une absence de tempête", "Kirjasi myrskypoissaolon"],
    ["Removed storm absence", "Fırtına devamsızlığını kaldırdı", "Tog bort stormfrånvaro", "A supprimé une absence de tempête", "Poisti myrskypoissaolon"],
    ["Entered SVS scores", "SVS puanları girdi", "Angav SVS-poäng", "A saisi des scores SVS", "Syötti SVS-pisteet"],
    ["Removed SVS scores", "SVS puanlarını kaldırdı", "Tog bort SVS-poäng", "A supprimé des scores SVS", "Poisti SVS-pisteet"],
    ["Changed the member password", "Üye şifresini değiştirdi", "Ändrade medlemslösenordet", "A changé le mot de passe des membres", "Vaihtoi jäsensalasanan"],
    ["Changed own password", "Kendi şifresini değiştirdi", "Ändrade sitt eget lösenord", "A changé son propre mot de passe", "Vaihtoi oman salasanansa"]
  ];

  const PATTERNS = [
    [/^(.*) · ends (.*)$/, "$1 · bitiş: $2", "$1 · slutar $2", "$1 · se termine le $2", "$1 · päättyy $2"],
    [/^(.*) \((Desert Storm|Canyon Storm), (\d+) weeks missed\)$/, "$1 ($2, $3 hafta kaçırıldı)", "$1 ($2, $3 veckor missade)", "$1 ($2, $3 semaines manquées)", "$1 ($2, $3 viikkoa poissa)"],
    [/^(\d+) \(frozen out next week\)$/, "$1 (gelecek hafta dışlanacak)", "$1 (utfryst nästa vecka)", "$1 (exclu la semaine prochaine)", "$1 (ulkona ensi viikolla)"],
    [/^Week starting Monday (.*)$/, "Pazartesi ile başlayan hafta: $1", "Vecka som börjar måndag $1", "Semaine commençant le lundi $1", "Viikko alkaa maanantaina $1"],
    [/^(.*) growth$/, "$1 gelişimi", "$1 utveckling", "Progression de $1", "$1 kehitys"],
    [/^Remove (.*) from the member list\?$/, "$1 üye listesinden kaldırılsın mı?", "Ta bort $1 från medlemslistan?", "Supprimer $1 de la liste des membres ?", "Poistetaanko $1 jäsenluettelosta?"],
    [/^Remove all of (.*)'s scores for this week\?$/, "$1 adlı üyenin bu haftaki tüm puanları kaldırılsın mı?", "Ta bort alla poäng för $1 den här veckan?", "Supprimer tous les scores de $1 pour cette semaine ?", "Poistetaanko kaikki jäsenen $1 pisteet tältä viikolta?"],
    [/^Set train lineup for (.*)$/, "$1 için tren kadrosunu belirledi", "Ställde in tåguppställning för $1", "A défini la composition du train pour $1", "Asetti junan kokoonpanon päivälle $1"],
    [/^Deleted (.*) entry (\d+)$/, "$1 kaydı $2 silindi", "Tog bort $1-post $2", "A supprimé l'entrée $1 $2", "Poisti merkinnän $1 $2"]
  ];

  // German (Deutsch)
  const DE = {
    "Home": "Startseite",
    "Train": "Zug",
    "Message Board": "Pinnwand",
    "Power": "Stärke",
    "Manage": "Verwalten",
    "Storm Attendance": "Sturm-Teilnahme",
    "SVS Scores": "SVS-Punkte",
    "Action Log": "Aktivitätsprotokoll",
    "Admin Login": "Admin-Login",
    "Enter the alliance password to continue.": "Gib das Allianz-Passwort ein, um fortzufahren.",
    "Password": "Passwort",
    "Enter": "Eintreten",
    "Wrong password.": "Falsches Passwort.",
    "Please log in": "Bitte anmelden",
    "You must log in to view this page.": "Du musst dich anmelden, um diese Seite zu sehen.",
    "Leaders only": "Nur für Anführer",
    "This page is for R4 and R5 leaders. Sign in through Admin Login with your in-game name.": "Diese Seite ist für R4- und R5-Anführer. Melde dich über den Admin-Login mit deinem Spielnamen an.",
    "Go to login": "Zum Login",
    "R4 or R5 leader?": "R4- oder R5-Anführer?",
    "Use Admin Login": "Admin-Login verwenden",
    "For R4 and R5 leaders. Sign in with your in-game name and your own password.": "Für R4- und R5-Anführer. Melde dich mit deinem Spielnamen und deinem eigenen Passwort an.",
    "In-game name": "Spielname",
    "Sign in": "Anmelden",
    "Sign out": "Abmelden",
    "Wrong username or password.": "Falscher Benutzername oder falsches Passwort.",
    "Not allowed, or something went wrong.": "Nicht erlaubt oder es ist ein Fehler aufgetreten.",
    "Announcements": "Ankündigungen",
    "Show older announcements": "Ältere Ankündigungen anzeigen",
    "Today's Train": "Heutiger Zug",
    "Frozen out next week (R4 and R5 only)": "Nächste Woche gesperrt (nur R4 und R5)",
    "Upcoming Events": "Kommende Events",
    "No announcements.": "Keine Ankündigungen.",
    "No events.": "Keine Events.",
    "Train 1 conductor:": "Zug 1 Schaffner:",
    "Train 2 conductor:": "Zug 2 Schaffner:",
    "No train lineup set for today yet.": "Für heute wurde noch keine Zugaufstellung festgelegt.",
    "Nobody is frozen out.": "Niemand ist gesperrt.",
    "Train lineup": "Zugaufstellung",
    "Set the lineup for this date": "Aufstellung für dieses Datum festlegen",
    "Train 1 conductor": "Zug 1 Schaffner",
    "Train 2 conductor": "Zug 2 Schaffner",
    "Save lineup": "Aufstellung speichern",
    "Member list": "Mitgliederliste",
    "New member name": "Neuer Mitgliedername",
    "Add": "Hinzufügen",
    "Remove selected": "Ausgewählte entfernen",
    "No lineup set for this date.": "Für dieses Datum ist keine Aufstellung festgelegt.",
    "Choose a date and all four names.": "Wähle ein Datum und alle vier Namen aus.",
    "Lineup saved.": "Aufstellung gespeichert.",
    "Choose a name": "Namen wählen",
    "Submit your power": "Deine Stärke eintragen",
    "Alliance power": "Allianzstärke",
    "T1 power, e.g. 65.65": "T1-Stärke, z. B. 65.65",
    "T2 power": "T2-Stärke",
    "T3 power": "T3-Stärke",
    "T4 power (optional)": "T4-Stärke (optional)",
    "T4 (optional)": "T4 (optional)",
    "Total Hero Power, e.g. 203.2": "Gesamte Heldenstärke, z. B. 203.2",
    "Submit": "Absenden",
    "Member": "Mitglied",
    "Please fill in the name, T1 to T3 and Total Hero Power.": "Bitte fülle den Namen, T1 bis T3 und die gesamte Heldenstärke aus.",
    "Power must be a number, like 65.65.": "Die Stärke muss eine Zahl sein, wie 65.65.",
    "Power submitted.": "Stärke eingetragen.",
    "Write a message": "Nachricht schreiben",
    "Post": "Posten",
    "No messages yet.": "Noch keine Nachrichten.",
    "Choose your name and write a message.": "Wähle deinen Namen und schreibe eine Nachricht.",
    "Post an announcement": "Ankündigung veröffentlichen",
    "Title": "Titel",
    "Announcement text": "Ankündigungstext",
    "End date (optional)": "Enddatum (optional)",
    "Post announcement": "Ankündigung posten",
    "Add an event": "Event hinzufügen",
    "Event title": "Event-Titel",
    "Details": "Details",
    "Add event": "Event hinzufügen",
    "Change my password": "Mein Passwort ändern",
    "New password": "Neues Passwort",
    "Owner tools (R5 only)": "Eigentümer-Werkzeuge (nur R5)",
    "Change the member password": "Mitgliederpasswort ändern",
    "New member password": "Neues Mitgliederpasswort",
    "Change member password": "Mitgliederpasswort ändern",
    "Change a leader password": "Anführer-Passwort ändern",
    "Leader in-game name": "Spielname des Anführers",
    "New leader password": "Neues Anführer-Passwort",
    "Change leader password": "Anführer-Passwort ändern",
    "Enter the leader in-game name.": "Gib den Spielnamen des Anführers ein.",
    "Leader password changed.": "Anführer-Passwort geändert.",
    "Delete an entry": "Eintrag löschen",
    "Announcement": "Ankündigung",
    "Event": "Event",
    "Message": "Nachricht",
    "Power entry": "Stärkeeintrag",
    "Entry number": "Eintragsnummer",
    "Delete": "Löschen",
    "Entry numbers can be seen in the Supabase table editor.": "Eintragsnummern sind im Supabase-Tabelleneditor sichtbar.",
    "Add a title and some text.": "Füge einen Titel und Text hinzu.",
    "Announcement posted.": "Ankündigung veröffentlicht.",
    "Add a title and a start time.": "Füge einen Titel und eine Startzeit hinzu.",
    "Event added.": "Event hinzugefügt.",
    "Use at least 6 characters.": "Verwende mindestens 6 Zeichen.",
    "Password changed.": "Passwort geändert.",
    "Use at least 8 characters.": "Verwende mindestens 8 Zeichen.",
    "Could not change the password. Try signing in again first.": "Passwort konnte nicht geändert werden. Bitte melde dich zuerst erneut an.",
    "Your password has been changed.": "Dein Passwort wurde geändert.",
    "Delete this entry for good?": "Diesen Eintrag endgültig löschen?",
    "Deleted.": "Gelöscht.",
    "Storm attendance": "Sturm-Teilnahme",
    "Reason (optional)": "Grund (optional)",
    "Log absence": "Abwesenheit eintragen",
    "Current streaks of consecutive missed weeks": "Aktuelle Serien aufeinanderfolgender verpasster Wochen",
    "Storm": "Sturm",
    "Weeks missed in a row": "Verpasste Wochen in Folge",
    "Last missed": "Zuletzt verpasst",
    "All logged absences": "Alle eingetragenen Abwesenheiten",
    "Date": "Datum",
    "Reason": "Grund",
    "Remove": "Entfernen",
    "No current streaks.": "Keine aktuellen Serien.",
    "Nothing logged yet.": "Noch nichts eingetragen.",
    "Choose a date and a member.": "Wähle ein Datum und ein Mitglied aus.",
    "Remove this entry?": "Diesen Eintrag entfernen?",
    "SVS daily scores": "Tägliche SVS-Punkte",
    "« Previous week": "« Vorherige Woche",
    "Next week »": "Nächste Woche »",
    "Enter scores": "Punkte eingeben",
    "Fill in any days you have. Blank days are left as they are, and saving a day again replaces its score.": "Trage alle verfügbaren Tage ein. Leere Tage bleiben unverändert, und erneutes Speichern ersetzt den Wert.",
    "Save scores": "Punkte speichern",
    "This week": "Diese Woche",
    "Name": "Name",
    "Mon": "Mo",
    "Tue": "Di",
    "Wed": "Mi",
    "Thu": "Do",
    "Fri": "Fr",
    "Sat": "Sa",
    "Sun": "So",
    "N/A": "k. A.",
    "No scores entered for this week yet.": "Für diese Woche wurden noch keine Punkte eingetragen.",
    "Choose a name.": "Wähle einen Namen aus.",
    "Scores must be numbers, like 1250000.": "Punkte müssen Zahlen sein, wie 1250000.",
    "Enter at least one score.": "Gib mindestens einen Punktestand ein.",
    "Action log": "Aktivitätsprotokoll",
    "The latest 300 updates made by R4 and R5 leaders, newest first.": "Die letzten 300 Änderungen durch R4- und R5-Anführer, neueste zuerst.",
    "When": "Wann",
    "Who": "Wer",
    "Rank": "Rang",
    "Action": "Aktion",
    "Posted announcement": "Ankündigung veröffentlicht",
    "Added event": "Event hinzugefügt",
    "Added member to list": "Mitglied zur Liste hinzugefügt",
    "Removed member from list": "Mitglied von der Liste entfernt",
    "Logged storm absence": "Sturm-Abwesenheit eingetragen",
    "Removed storm absence": "Sturm-Abwesenheit entfernt",
    "Entered SVS scores": "SVS-Punkte eingetragen",
    "Removed SVS scores": "SVS-Punkte entfernt",
    "Changed the member password": "Mitgliederpasswort geändert",
    "Changed own password": "Eigenes Passwort geändert"
  };

  const DE_PATTERNS = [
    "$1 · endet am $2",
    "$1 ($2, $3 Wochen verpasst)",
    "$1 (nächste Woche gesperrt)",
    "Woche ab Montag, $1",
    "$1 Wachstum",
    "$1 von der Mitgliederliste entfernen?",
    "Alle Punkte von $1 für diese Woche entfernen?",
    "Zugaufstellung für $1 festgelegt",
    "Eintrag $1 $2 gelöscht"
  ];

  // Simplified Chinese (简体中文)
  const ZH = {
    "Home": "首页",
    "Train": "火车",
    "Message Board": "留言板",
    "Power": "战力",
    "Manage": "管理",
    "Storm Attendance": "风暴出勤",
    "SVS Scores": "SVS积分",
    "Action Log": "操作日志",
    "Admin Login": "管理员登录",
    "Enter the alliance password to continue.": "请输入联盟密码以继续。",
    "Password": "密码",
    "Enter": "进入",
    "Wrong password.": "密码错误。",
    "Please log in": "请登录",
    "You must log in to view this page.": "您必须登录才能查看此页面。",
    "Leaders only": "仅限管理层",
    "This page is for R4 and R5 leaders. Sign in through Admin Login with your in-game name.": "此页面仅供R4和R5管理层使用。请通过“管理员登录”并使用您的游戏名称登录。",
    "Go to login": "前往登录",
    "R4 or R5 leader?": "R4或R5管理层？",
    "Use Admin Login": "使用管理员登录",
    "For R4 and R5 leaders. Sign in with your in-game name and your own password.": "供R4和R5管理层使用。请使用您的游戏名称和您自己的密码登录。",
    "In-game name": "游戏名称",
    "Sign in": "登录",
    "Sign out": "退出登录",
    "Wrong username or password.": "用户名或密码错误。",
    "Not allowed, or something went wrong.": "无权限，或出现了错误。",
    "Announcements": "公告",
    "Show older announcements": "显示更早的公告",
    "Today's Train": "今日火车",
    "Frozen out next week (R4 and R5 only)": "下周被排除（仅限R4和R5）",
    "Upcoming Events": "即将到来的活动",
    "No announcements.": "暂无公告。",
    "No events.": "暂无活动。",
    "Train 1 conductor:": "火车1列车长：",
    "Train 2 conductor:": "火车2列车长：",
    "No train lineup set for today yet.": "今天尚未设置火车阵容。",
    "Nobody is frozen out.": "无人被排除。",
    "Train lineup": "火车阵容",
    "Set the lineup for this date": "设置该日期的阵容",
    "Train 1 conductor": "火车1列车长",
    "Train 2 conductor": "火车2列车长",
    "Save lineup": "保存阵容",
    "Member list": "成员列表",
    "New member name": "新成员名称",
    "Add": "添加",
    "Remove selected": "移除所选",
    "No lineup set for this date.": "该日期尚未设置阵容。",
    "Choose a date and all four names.": "请选择日期和全部四个名字。",
    "Lineup saved.": "阵容已保存。",
    "Choose a name": "选择名字",
    "Submit your power": "提交您的战力",
    "Alliance power": "联盟战力",
    "T1 power, e.g. 65.65": "T1战力，例如 65.65",
    "T2 power": "T2战力",
    "T3 power": "T3战力",
    "T4 power (optional)": "T4战力（可选）",
    "T4 (optional)": "T4（可选）",
    "Total Hero Power, e.g. 203.2": "英雄总战力，例如 203.2",
    "Submit": "提交",
    "Member": "成员",
    "Please fill in the name, T1 to T3 and Total Hero Power.": "请填写名字、T1至T3以及英雄总战力。",
    "Power must be a number, like 65.65.": "战力必须是数字，例如 65.65。",
    "Power submitted.": "战力已提交。",
    "Write a message": "写一条留言",
    "Post": "发布",
    "No messages yet.": "暂无留言。",
    "Choose your name and write a message.": "请选择您的名字并写一条留言。",
    "Post an announcement": "发布公告",
    "Title": "标题",
    "Announcement text": "公告内容",
    "End date (optional)": "结束日期（可选）",
    "Post announcement": "发布公告",
    "Add an event": "添加活动",
    "Event title": "活动标题",
    "Details": "详情",
    "Add event": "添加活动",
    "Change my password": "修改我的密码",
    "New password": "新密码",
    "Owner tools (R5 only)": "所有者工具（仅限R5）",
    "Change the member password": "修改成员密码",
    "New member password": "新的成员密码",
    "Change member password": "修改成员密码",
    "Change a leader password": "修改管理层密码",
    "Leader in-game name": "管理层游戏名称",
    "New leader password": "新的管理层密码",
    "Change leader password": "修改管理层密码",
    "Enter the leader in-game name.": "请输入管理层游戏名称。",
    "Leader password changed.": "管理层密码已修改。",
    "Delete an entry": "删除记录",
    "Announcement": "公告",
    "Event": "活动",
    "Message": "留言",
    "Power entry": "战力记录",
    "Entry number": "记录编号",
    "Delete": "删除",
    "Entry numbers can be seen in the Supabase table editor.": "记录编号可在 Supabase 表格编辑器中查看。",
    "Add a title and some text.": "请添加标题和内容。",
    "Announcement posted.": "公告已发布。",
    "Add a title and a start time.": "请添加标题和开始时间。",
    "Event added.": "活动已添加。",
    "Use at least 6 characters.": "请至少使用6个字符。",
    "Password changed.": "密码已修改。",
    "Use at least 8 characters.": "请至少使用8个字符。",
    "Could not change the password. Try signing in again first.": "无法修改密码。请先重新登录再试。",
    "Your password has been changed.": "您的密码已修改。",
    "Delete this entry for good?": "确定永久删除此记录吗？",
    "Deleted.": "已删除。",
    "Storm attendance": "风暴出勤",
    "Reason (optional)": "原因（可选）",
    "Log absence": "记录缺席",
    "Current streaks of consecutive missed weeks": "当前连续缺席周数",
    "Storm": "风暴",
    "Weeks missed in a row": "连续缺席周数",
    "Last missed": "最近缺席",
    "All logged absences": "所有缺席记录",
    "Date": "日期",
    "Reason": "原因",
    "Remove": "移除",
    "No current streaks.": "目前没有连续缺席记录。",
    "Nothing logged yet.": "暂无记录。",
    "Choose a date and a member.": "请选择日期和成员。",
    "Remove this entry?": "确定移除此记录吗？",
    "SVS daily scores": "SVS每日积分",
    "« Previous week": "« 上一周",
    "Next week »": "下一周 »",
    "Enter scores": "录入积分",
    "Fill in any days you have. Blank days are left as they are, and saving a day again replaces its score.": "填写您有数据的日期。留空的日期保持不变，再次保存某一天将替换该天的积分。",
    "Save scores": "保存积分",
    "This week": "本周",
    "Name": "名称",
    "Mon": "周一",
    "Tue": "周二",
    "Wed": "周三",
    "Thu": "周四",
    "Fri": "周五",
    "Sat": "周六",
    "Sun": "周日",
    "N/A": "无",
    "No scores entered for this week yet.": "本周尚未录入积分。",
    "Choose a name.": "请选择名字。",
    "Scores must be numbers, like 1250000.": "积分必须是数字，例如 1250000。",
    "Enter at least one score.": "请至少录入一个积分。",
    "Action log": "操作日志",
    "The latest 300 updates made by R4 and R5 leaders, newest first.": "R4和R5管理层最近的300条更新，最新的在前。",
    "When": "时间",
    "Who": "操作人",
    "Rank": "级别",
    "Action": "操作",
    "Posted announcement": "发布了公告",
    "Added event": "添加了活动",
    "Added member to list": "将成员添加到列表",
    "Removed member from list": "将成员从列表移除",
    "Logged storm absence": "记录了风暴缺席",
    "Removed storm absence": "移除了风暴缺席记录",
    "Entered SVS scores": "录入了SVS积分",
    "Removed SVS scores": "移除了SVS积分",
    "Changed the member password": "修改了成员密码",
    "Changed own password": "修改了自己的密码"
  };

  const ZH_PATTERNS = [
    "$1 · 截止：$2",
    "$1（$2，缺席$3周）",
    "$1（下周被排除）",
    "从周一 $1 开始的一周",
    "$1 的成长",
    "要将 $1 从成员列表中移除吗？",
    "要移除 $1 本周的所有积分吗？",
    "设置了 $1 的火车阵容",
    "删除了 $1 记录 $2"
  ];

  const dict = new Map();
  WORDS.forEach(w => dict.set(w[0], w.slice(1)));

  let lang = 'en';
  try { lang = localStorage.getItem('lowx_lang') || 'en'; } catch (e) {}
  if (!LANGS[lang]) lang = 'en';

  function translate(en) {
    if (lang === 'en') return en;
    if (lang === 'de') {
      if (DE[en] !== undefined) return DE[en];
      for (let k = 0; k < PATTERNS.length; k++) {
        if (PATTERNS[k][0].test(en)) return en.replace(PATTERNS[k][0], DE_PATTERNS[k]);
      }
      return en;
    }
    if (lang === 'zh') {
      if (ZH[en] !== undefined) return ZH[en];
      for (let k = 0; k < PATTERNS.length; k++) {
        if (PATTERNS[k][0].test(en)) return en.replace(PATTERNS[k][0], ZH_PATTERNS[k]);
      }
      return en;
    }
    const i = ORDER.indexOf(lang);
    const hit = dict.get(en);
    if (hit) return hit[i];
    for (const p of PATTERNS) {
      if (p[0].test(en)) return en.replace(p[0], p[1 + i]);
    }
    return en;
  }

  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE']);

  function apply(node, en) {
    const m = en.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = m[2];
    if (!core) { node.__tr = node.nodeValue; return; }
    const out = m[1] + translate(core) + m[3];
    if (out !== node.nodeValue) {
      const p = node.parentNode;
      if (p && p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', core);
      node.nodeValue = out;
    }
    node.__tr = out;
  }

  function handleText(node) {
    const p = node.parentNode;
    if (!p || SKIP.has(p.nodeName)) return;
    if (node.__tr !== undefined && node.nodeValue === node.__tr) { apply(node, node.__en); return; }
    node.__en = node.nodeValue;
    apply(node, node.__en);
  }

  function walk(root) {
    if (root.nodeType === 3) { handleText(root); return; }
    if (root.nodeType !== 1 || SKIP.has(root.nodeName)) return;
    if (root.hasAttribute('placeholder')) {
      if (root.__enph === undefined) root.__enph = root.getAttribute('placeholder');
      root.setAttribute('placeholder', translate(root.__enph));
    }
    root.childNodes.forEach(walk);
  }

  function ensureSelect() {
    const nav = document.getElementById('nav');
    if (!nav || nav.querySelector('#lang')) return;
    const sel = document.createElement('select');
    sel.id = 'lang';
    sel.setAttribute('aria-label', 'Language');
    Object.keys(LANGS).forEach(k => {
      const o = document.createElement('option');
      o.value = k;
      o.textContent = LANGS[k];
      if (k === lang) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = () => setLang(sel.value);
    const right = nav.querySelector('.navright');
    const admin = nav.querySelector('a.adminlink');
    if (right) right.insertBefore(sel, right.firstChild);
    else if (admin) nav.insertBefore(sel, admin);
    else nav.appendChild(sel);
  }

  function setLang(l) {
    lang = LANGS[l] ? l : 'en';
    try { localStorage.setItem('lowx_lang', lang); } catch (e) {}
    document.documentElement.lang = lang;
    walk(document.body);
  }

  const nativeAlert = window.alert.bind(window);
  const nativeConfirm = window.confirm.bind(window);
  window.alert = m => nativeAlert(translate(String(m)));
  window.confirm = m => nativeConfirm(translate(String(m)));

  function start() {
    document.documentElement.lang = lang;
    ensureSelect();
    walk(document.body);
    new MutationObserver(muts => {
      muts.forEach(m => {
        if (m.type === 'childList') m.addedNodes.forEach(walk);
        else if (m.type === 'characterData') handleText(m.target);
      });
      ensureSelect();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
