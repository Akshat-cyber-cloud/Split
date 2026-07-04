$ip = [System.Net.IPAddress]::Parse('2406:da12:5ca:b701:9c80:d3f0:65d6:9591')
$ipBytes = $ip.GetAddressBytes()
$data = Invoke-RestMethod -Uri 'https://ip-ranges.amazonaws.com/ip-ranges.json'
$matches = @()
foreach ($prefix in $data.ipv6_prefixes) {
    $prefixIp, $prefixLen = $prefix.ipv6_prefix.Split('/')
    $prefixNet = [System.Net.IPAddress]::Parse($prefixIp)
    $prefixBytes = $prefixNet.GetAddressBytes()
    
    $maskBytes = New-Object byte[] 16
    $len = [int]$prefixLen
    for ($i=0; $i -lt 16; $i++) {
        if ($len -ge 8) {
            $maskBytes[$i] = 255
            $len -= 8
        } elseif ($len -gt 0) {
            $maskBytes[$i] = [byte](256 - [Math]::Pow(2, 8-$len))
            $len = 0
        } else {
            $maskBytes[$i] = 0
        }
    }
    
    $isMatch = $true
    for ($i=0; $i -lt 16; $i++) {
        if (($ipBytes[$i] -band $maskBytes[$i]) -ne ($prefixBytes[$i] -band $maskBytes[$i])) {
            $isMatch = $false;
            break;
        }
    }
    if ($isMatch) {
        $matches += $prefix
    }
}
$matches | Format-Table -AutoSize
