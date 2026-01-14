import { TemplateRef } from "@angular/core";

export interface Toaster {
    template: TemplateRef<any>;
	classname?: string;
	delay?: number;
}
