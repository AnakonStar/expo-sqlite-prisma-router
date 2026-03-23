const toPhone = (phone: string): string => {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 13 && cleaned.startsWith('55')) {
        return cleaned.replace(/(\d{2})(\d{2})(\d{5})(\d{4})/, '+$1 ($2) $3-$4');
    } else if (cleaned.length === 12 && cleaned.startsWith('55')) {
        return cleaned.replace(/(\d{2})(\d{2})(\d{4})(\d{4})/, '+$1 ($2) $3-$4');
    } else if (cleaned.length === 11) {
        return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (cleaned.length === 10) {
        return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return phone;
};

const toCPF = (cpf: string): string => {
    if (!cpf) return '';
    const cleaned = cpf.replace(/\D/g, '');
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

const toCNPJ = (cnpj: string): string => {
    if (!cnpj) return '';
    const cleaned = cnpj.replace(/\D/g, '');
    return cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
};

const toDateToAgo = (date: Date | string): string => {
    if (!date) return '';
    const now = new Date();
    const pastDate = new Date(date);
    const seconds = Math.floor((now.getTime() - pastDate.getTime()) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    if (minutes > 0) return `${minutes}m`;
    return `${seconds}s`;
};

const toDateToAgoDynamic = (date: Date | string): string => {
    if (!date) return '';
    const now = new Date();
    const pastDate = new Date(date);
    const seconds = Math.floor((now.getTime() - pastDate.getTime()) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days <= 9) {
        if (days > 0) return `${days}d`;
        if (hours > 0) return `${hours}h`;
        if (minutes > 0) return `${minutes}m`;
        return `${seconds}s`;
    }

    const options: Intl.DateTimeFormatOptions = days > 365
        ? { day: '2-digit', month: 'short', year: 'numeric' }
        : { day: '2-digit', month: 'short' };

    return pastDate.toLocaleDateString('pt-BR', options).replace('.', '');
};

const toDate = (date: Date | string | null | undefined): string => {
    if (!date) return '';
    if (typeof date === 'string') {
        date = new Date(date);
    };
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });
}

const toDatetime = (date: Date | string | null | undefined): string => {
    if (!date) return '';
    if (typeof date === 'string') {
        date = new Date(date);
    };
    return date.toLocaleDateString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });
}

const toDateDynamic = (date: Date | string | null | undefined): string => {
    if (!date) return '';
    if (typeof date === 'string') {
        date = new Date(date);
    }
    // Zera horas, minutos, segundos e milissegundos para comparar apenas datas
    const now = new Date();
    const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const diffMs = targetDate.getTime() - nowDate.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        return 'Hoje';
    }
    if (diffDays > 0 && diffDays <= 7) {
        return `Em ${diffDays === 1 ? '1d' : `${diffDays}d`}`;
    }
    if (diffDays > 7 && diffDays < 30) {
        const weeks = Math.round(diffDays / 7);
        return `Em ${weeks === 1 ? '1 sem' : `${weeks} sem`}`;
    }
    if (diffDays >= 30) {
        const months = Math.round(diffDays / 30);
        return `Em ${months === 1 ? '1 mês' : `${months}m`}`;
    }
    // Para datas passadas
    if (diffDays < 0 && diffDays >= -7) {
        const absDays = Math.abs(diffDays);
        return `Há ${absDays === 1 ? '1d' : `${absDays}d`}`;
    }
    if (diffDays < -7 && diffDays > -30) {
        const absWeeks = Math.round(Math.abs(diffDays) / 7);
        return `Há ${absWeeks === 1 ? '1 sem' : `${absWeeks} sem`}`;
    }
    if (diffDays <= -30) {
        const absMonths = Math.round(Math.abs(diffDays) / 30);
        return `Há ${absMonths === 1 ? '1 mês' : `${absMonths}m`}`;
    }
    return '';
}

const toDateWithMonthName = (dateString: Date | string | null | undefined) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = date.toLocaleDateString("pt-BR", { month: "short" });
    const year = date.getFullYear();
    const time = date.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)
        } ${year} • ${time}`;
};

const toBRL = (value: number | string): string => {
    if (typeof value === 'string') {
        value = parseFloat(value.replace(/[^\d.-]/g, ''));
    }

    if (isNaN(value) || !value) return 'R$ 0,00';

    return (value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export const Formatters = {
    toPhone,
    toBRL,
    toCPF,
    toCNPJ,
    toDateToAgo,
    toDateToAgoDynamic,
    toDate,
    toDatetime,
    toDateWithMonthName,
    toDateDynamic
};