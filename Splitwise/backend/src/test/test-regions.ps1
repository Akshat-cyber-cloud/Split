$regions = @(
    "ap-south-1",
    "ap-southeast-1",
    "ap-northeast-1",
    "ap-northeast-2",
    "ap-northeast-3",
    "us-east-1",
    "us-east-2",
    "us-west-1",
    "us-west-2",
    "eu-central-1",
    "eu-west-1"
)

foreach ($r in $regions) {
    Write-Host "Testing region: $r..."
    $url = "postgresql://postgres.xtygrgyrnfutogrihxby:postgres@aws-0-$r.pooler.supabase.com:6543/postgres"
    $env:DATABASE_URL = $url
    $output = npx prisma db pull 2>&1
    $outputLine = $output | Out-String
    if ($outputLine -like "*ENOTFOUND*") {
        Write-Host "  Result: Tenant not found in $r"
    } elseif ($outputLine -like "*password authentication failed*") {
        Write-Host "  Result: Tenant FOUND! Password failed."
    } elseif ($outputLine -like "*Can't reach database server*") {
        Write-Host "  Result: Can't reach server in $r"
    } else {
        Write-Host "  Result: $outputLine"
    }
}
