function ipv4Parser(ip, subnet) {

  const ipParts = ip.split('.').map(Number);
  const maskParts = subnet.split('.').map(Number);
 
  const network = [];
  const host = [];
  
  for (let i = 0; i < 4; i++) {
  
    network.push(ipParts[i] & maskParts[i]);

    const invertedMask = ~maskParts[i] & 0xFF;
    host.push(ipParts[i] & invertedMask);
  }

  return [network.join('.'), host.join('.')];
}