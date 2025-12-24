import logo from './logo.svg';
import './App.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className='App'>
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="airpods.jpg" />
      <Card.Body>
        <Card.Title>AirPods</Card.Title>
        <Card.Text>
          AirPods 20 hours battery.
        </Card.Text>
        <Button variant="primary">$250</Button>
      </Card.Body>
    </Card>

    </div>
  );
}

export default App;
