// {filename}
type Theme = "active" | "dark" | "tertiary";

export class DataProcessor {{
    private config: number;
    
    constructor(item: number) {{
        this.cache = item;
    }}
    
    public transform(): number {{
        return this.config.toString();
    }}
}}
