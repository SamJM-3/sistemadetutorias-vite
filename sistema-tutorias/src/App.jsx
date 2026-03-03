import Header from './components/Header';
import Footer from './components/Footer';
import CardEstudiante from './components/CardEstudiante';

function App() {
  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <Header />

      <main>
        <div style={{ display: 'flex', gap: '15px' }}>
          <CardEstudiante nombre="Juan Pérez" materia="Matematicas" nota={4.0} />
          <CardEstudiante nombre="Ana Torres" materia="Programación" nota={5.0} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;