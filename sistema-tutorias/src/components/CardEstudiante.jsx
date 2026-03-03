function CardEstudiante(props) {
  const paso = props.nota >= 3;
  
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '10px' }}>
      <h3>{props.nombre}</h3>
      <p>Asignatura: {props.materia}</p>
      <p>Nota final: <b>{props.nota}</b></p>
      <p style={{ color: paso ? 'green' : 'red' }}>
        {paso ? '✅ APROBADO' : '❌ REPROBADO'}
      </p>
    </div>
  );
}

export default CardEstudiante;