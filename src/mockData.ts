export const tokens = [
    {
        id: 'eth',
        symbol: 'ETH',
        name: 'Ethereum',
        balance: '4.25',
        valueUsd: '11245.50',
        change24h: '+2.4%',
        icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=024'
    },
    {
        id: 'btc',
        symbol: 'BTC',
        name: 'Bitcoin',
        balance: '0.12',
        valueUsd: '7820.40',
        change24h: '-1.2%',
        icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=024'
    },
    {
        id: 'aur',
        symbol: 'AUR',
        name: 'Auron',
        balance: '12500.00',
        valueUsd: '1250.00',
        change24h: '+15.8%',
        icon: 'https://cryptologos.cc/logos/solana-sol-logo.png?v=024' // Mocking with SOL logo for visual
    },
    {
        id: 'usdc',
        symbol: 'USDC',
        name: 'USD Coin',
        balance: '2540.00',
        valueUsd: '2540.00',
        change24h: '0.0%',
        icon: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png?v=024'
    }
];

export const transactions = [
    {
        id: 1,
        hash: '0x7e...8f2a',
        type: 'Receive',
        asset: 'ETH',
        amount: '0.5',
        status: 'Success',
        timestamp: '2 hours ago'
    },
    {
        id: 2,
        hash: '0x3a...1b4c',
        type: 'Send',
        asset: 'AUR',
        amount: '500',
        status: 'Pending',
        timestamp: '45 mins ago'
    },
    {
        id: 3,
        hash: '0x9d...4e6f',
        type: 'Swap',
        asset: 'BTC to ETH',
        amount: '0.05',
        status: 'Success',
        timestamp: '1 day ago'
    },
    {
        id: 4,
        hash: '0x2b...9a0d',
        type: 'Receive',
        asset: 'USDC',
        amount: '1000',
        status: 'Failed',
        timestamp: '2 days ago'
    }
];

export const walletInfo = {
    address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    network: 'Ethereum Mainnet',
    blockHeight: '18,450,210',
    totalBalanceUsd: '22,855.90'
};
