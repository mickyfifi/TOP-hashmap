import './styles.css';
import { HashMap } from './HashMap.js';

const hashMap = new HashMap();

hashMap.set('snake', 1);
hashMap.set('dog', 2);
hashMap.set('cat', 3);

console.log(hashMap.length());

hashMap.grow();

console.log(hashMap.length());
console.log(hashMap.get('snake'));