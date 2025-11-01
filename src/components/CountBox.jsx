import counterStore from '../stores/counterStore';

function CountBox() {
  const { count } = counterStore();

  return (
    <div>
      <h2>{count}</h2>
    </div>
  );
}

export default CountBox;
