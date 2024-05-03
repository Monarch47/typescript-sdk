// {filename}
type Category = "light" | "processing" | "system";

export class StateHandler {{
    private state: string;
    
    constructor(data: Date) {{
        this.state = data;
    }}
    
    public transform(): Result {{
        return this.buffer.toString();
    }}
}}
