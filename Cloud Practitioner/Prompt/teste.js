const categories = {
    "historia": {
        name: "História",
        image: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
        description: "Indio é um personagem fictício que aparece em histórias de ficção científica e fantasia.",
        questions: [
            {
                question: "Qual o nome do primeiro presidente do Brasil?",
                options: [
                    {
                        option: "Dilma Rousseff"
                    },
                    {
                        option: "Lula"
                    },
                    {
                        option: "Getúlio Vargas"
                    },
                    {
                        option: "Juscelino Kubitschek"
                    }
                ],
                answer: "Getúlio Vargas"
            },
            {
                question: "Qual o nome do primeiro presidente do Brasil?",
                options: [
                    {
                        option: "Dilma Rousseff"
                    }
                ],
                answer: "Getúlio Vargas"
            },
            {
                question: "Qual o nome do primeiro presidente do Brasil?",
                options: [
                    {
                        option: "Dilma Rousseff"
                    }
                ],
                answer: "Getúlio Vargas"
            },
            {
                question: "Qual o nome do primeiro presidente do Brasil?",
                options: [
                    {
                        option: "Dilma Rousseff"
                    }
                ],
                answer: "Getúlio Vargas"
            }
        ]
    },
    "matematica": {
        name: "Matemática",
        image: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
        description: "Matemática é um assunto que envolve números, cálculos e figuras geométricas.",
        questions: [
            {
                question: "Qual o resultado da soma de 1 + 1?",
                options: [
                    {
                        option: "2"
                    },
                    {
                        option: "3"
                    },
                    {
                        option: "4"
                    },
                    {
                        option: "5"
                    }
                ],
                answer: "2"
            }
        ]
    }
};

const renderCategoriesHtml = () => {
    return `
    <div class="categories">
        ${categories.map((category) => {
        return `
                <div class="category">
                    <h2>${category.name}</h2>
                    <p>${category.description}</p>
                    <div class="questions">
                        ${category.questions.map((question) => {
            return `
                                <div class="question">
                                    <h3>${question.question}</h3>
                                    <div class="options">
                                        ${question.options.map((option) => {
                return `
                                                <div class="option">
                                                    ${option.option}
                                                </div>
                                            `
            }).join("")}
                                    </div>
                                </div>
                            `
        }).join("")}
                    </div>
                </div>
            `
    }).join("")}
    </div>
    `
}
console.log(renderCategoriesHtml());

console.log(categories);
