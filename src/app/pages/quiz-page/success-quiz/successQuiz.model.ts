export interface IQuestionData {
    id: number,
    questions: string,
    optionA: string,
    optionB: string,
    optionC: string,
    optionD: string,
}
export interface IchoosedAnswer {
    questionNumber: number,
    ChoosedAnswer: string
}
export interface IchooseObject {
    [Key: string]: string
}
export interface IinitialData {
    No_of_Questions: number,
    languages: string,
    levels: string
}