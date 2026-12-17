import { Link } from 'react-router-dom';
import SEO, { serviceSchema, faqSchema } from '../../components/SEO';
import TopBar from '../../components/TopBar';
import PromoBanner from '../../components/PromoBanner';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Recensioni from '../../components/Recensioni';
import FormPreventivo from '../../components/FormPreventivo';
import FAQ from '../../components/FAQ';
import { Thermometer, VolumeX, Shield, Sparkles, CheckCircle, Euro } from 'lucide-react';
import GalleriaLavori from '../../components/GalleriaLavori';

export default function FinestrePVC() {
  const faqItems = [
    {
      question: 'Quanto durano le finestre in PVC?',
      answer: 'La durata dipende da esposizione, posa e cura delle parti mobili. Chiedi quali controlli fare su guarnizioni e ferramenta e conserva le istruzioni relative al modello scelto.',
    },
    {
      question: 'Le finestre in PVC sono sicure?',
      answer: 'Verifica quali chiusure, vetri e maniglie sono inclusi nella configurazione offerta per ogni apertura. Per un requisito specifico chiedi la documentazione della finestra completa.',
    },
    {
      question: 'Quanto costa una finestra in PVC?',
      answer: 'Per confrontare il costo indica larghezza, altezza, numero di ante e finitura. Separa il prezzo della finestra da posa, rimozione, trasporto e ripristini.',
    },
    {
      question: 'Il PVC si deteriora con il sole?',
      answer: 'Per le facciate più esposte chiedi quali finiture sono adatte, come pulirle e quali condizioni prevede la garanzia sul colore.',
    },
  ];

  const caratteristiche = [
    {
      icon: Thermometer,
      title: 'Isolamento termico superiore',
      description: 'Confronta la trasmittanza Uw della finestra completa a parità di dimensioni e apertura.',
    },
    {
      icon: VolumeX,
      title: 'Schermo acustico efficace',
      description: 'Se la stanza affaccia sulla strada, chiedi il dato acustico della configurazione proposta, compresi telaio e vetro.',
    },
    {
      icon: Shield,
      title: 'Dotazioni di sicurezza',
      description: 'Serrature multipunto, cardini antieffrazione e vetri di sicurezza per proteggere la tua famiglia da intrusioni.',
    },
    {
      icon: Sparkles,
      title: 'Manutenzione ordinaria',
      description: 'Segui le istruzioni del produttore per la pulizia del profilo e il controllo periodico delle parti mobili.',
    },
    {
      icon: Euro,
      title: 'Costi da confrontare',
      description: 'Richiedi due offerte per gli stessi vani e confronta il totale delle voci incluse.',
    },
    {
      icon: CheckCircle,
      title: 'Rimozione dei vecchi infissi',
      description: 'Chiedi se trasporto e smaltimento dei vecchi telai sono inclusi nella voce di posa.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Finestre in PVC | Infissi ad Alta Efficienza | Renova Solution"
        description="Finestre in PVC in Friuli Venezia Giulia e Veneto. Confronta aperture, vetri, posa e costi per vano e richiedi un sopralluogo a Renova Solution."
        keywords="finestre pvc, infissi pvc, finestre pvc friuli, infissi pvc veneto, finestre pvc prezzi, serramenti pvc, finestre isolamento termico"
        canonical="https://www.renovasolution.it/infissi/finestre-pvc"
        ogImage="/images/confronto-finestre.jpg"
        schema={[
          serviceSchema('Finestre in PVC', 'Vendita e installazione finestre in PVC ad alta efficienza termica', 'https://www.renovasolution.it/infissi/finestre-pvc'),
          faqSchema(faqItems)
        ]}
      />
      <TopBar />
      <PromoBanner />
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="/images/infissi.jpg"
            alt="Finestre in PVC moderne" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-white/70 text-sm mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/infissi" className="hover:text-white">Infissi</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Finestre in PVC</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 max-w-3xl">
            Finestre in PVC: Comfort, Risparmio e Sicurezza per la Tua Casa
          </h1>
          <p className="text-white/80 text-lg max-w-xl mb-6">
            Scegli la configurazione stanza per stanza. Indica quali finestre affacciano sulla strada, dove manca spazio per le ante e quali finiture vuoi conservare.
          </p>
          <div className="flex gap-4">
            <Link 
              to="/contatti"
              className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition-colors"
            >
              Richiedi preventivo gratuito
            </Link>
            <Link 
              to="/contatti"
              className="inline-block bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-medium hover:bg-white/30 transition-colors"
            >
              Scopri i prezzi
            </Link>
          </div>
        </div>
      </section>

      {/* Perché scegliere il PVC */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Come confrontare due preventivi per finestre in PVC
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Prendi la stessa apertura, per esempio una finestra della cucina da 120 × 140 cm a due ante. Chiedi a entrambi i fornitori di indicare vetro, colore interno ed esterno, tipo di apertura e prestazione della finestra completa.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                In un esempio, la prima offerta indica 650 euro per la finestra, 140 per la posa e 60 per il ritiro. La seconda indica 810 euro compresa la posa, ma esclude il ritiro. Se il ritiro costa altri 60 euro, il secondo totale arriva a 870 euro. Verifica che le due offerte trattino allo stesso modo anche IVA e ripristini.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-orange-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-orange-500">850 €</div>
                  <div className="text-sm text-gray-600">Esempio A con ritiro</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-orange-500">870 €</div>
                  <div className="text-sm text-gray-600">Esempio B con ritiro</div>
                </div>
              </div>
              <Link 
                to="/contatti"
                className="inline-block bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition-colors"
              >
                Prenota sopralluogo gratuito
              </Link>
            </div>
            <div className="relative">
              <img 
                src="/images/finestra-pvc.jpg" 
                alt="Dettaglio finestra PVC" 
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Caratteristiche */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Tecnologia e prestazioni al top</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Le nostre finestre in PVC sono progettate con le tecnologie più avanzate per garantire il massimo comfort abitativo.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {caratteristiche.map((c) => (
              <div key={c.title} className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
                <c.icon className="w-10 h-10 text-orange-500 mb-4" />
                <h3 className="font-semibold mb-3">{c.title}</h3>
                <p className="text-gray-600 text-sm">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Configurazioni */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Configurazioni disponibili</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'Battente', desc: 'La classica apertura verso l\'interno o l\'esterno' },
              { name: 'Scorrevole', desc: 'Ideale per spazi ridotti e grandi vetrate' },
              { name: 'Tilt-and-Turn', desc: 'Apertura a vasistas e a battente in un solo sistema' },
              { name: 'Fissa', desc: 'Per lucernari e aperture decorative' },
            ].map((t) => (
              <div key={t.name} className="text-center p-6 border border-gray-200 rounded-lg hover:border-orange-500 transition-colors">
                <h3 className="font-semibold mb-2">{t.name}</h3>
                <p className="text-gray-600 text-sm">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detrazione fiscale */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-4">
                Cosa portare al sopralluogo per i nuovi infissi
              </h2>
              <p className="text-white/80 leading-relaxed mb-6">
                Prepara un elenco delle aperture e indica per ciascuna il problema principale. Le misure indicative aiutano a impostare il preventivo. Il rilievo definitivo spetta al tecnico.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Una foto interna del vano con maniglia e davanzale',
                  'Una foto del cassonetto e delle guide esistenti',
                  'Larghezza e altezza indicative con unità di misura',
                  'Elenco delle finiture da conservare e dei ripristini richiesti',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
              <Link 
                to="/contatti"
                className="inline-block bg-white text-blue-900 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
              >
                Richiedi un sopralluogo
              </Link>
            </div>
            <div className="relative">
              <img 
                src="/images/detrazioni-fiscali.jpg" 
                alt=""
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Colori e finiture */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Colori e finiture</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Le nostre finestre in PVC sono disponibili in una vasta gamma di colori e finiture per abbinarsi perfettamente allo stile della tua casa.
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {['Bianco', 'Avorio', 'Noce', 'Mogano', 'Grigio', 'Antracite'].map((colore) => (
              <div key={colore} className="text-center">
                <div className={`w-16 h-16 rounded-full mx-auto mb-2 ${
                  colore === 'Bianco' ? 'bg-white border-2 border-gray-200' :
                  colore === 'Avorio' ? 'bg-yellow-50 border-2 border-yellow-100' :
                  colore === 'Noce' ? 'bg-amber-700' :
                  colore === 'Mogano' ? 'bg-red-900' :
                  colore === 'Grigio' ? 'bg-gray-400' :
                  'bg-gray-800'
                }`}></div>
                <span className="text-sm text-gray-600">{colore}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progetti realizzati */}
      <GalleriaLavori filtroCategoria="infissi" maxProgetti={5} mostraLinkCompleto={true} />

      <Recensioni />
      <FormPreventivo />
      <FAQ title="FAQ sulle Finestre in PVC" items={faqItems} />
      <Footer />
    </div>
  );
}
