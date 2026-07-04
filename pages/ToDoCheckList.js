exports.checkListPage = class checkListPage{

constructor (page){
this.page = page;
this.textBoxField = page.getByTestId('text-input')
this.allButtons = page.getByTestId('footer-navigation')

}


async textBoxFieldActions(item){
      await this.textBoxField.click();
      await this.textBoxField.fill(item);
      await this.textBoxField.press('Enter');
}

async verifyAllButtons(button){
  // await this.page.getByTestId('footer-navigation').toContainText(button)    
   await this.page.getByRole('link', { name: button }).click()
}
   
}

exports.baseUrlPage = class baseUrlPage{
    constructor (page){
    this.page = page;
}
async goToURL(){
    await this.page.goto('https://todomvc.com/examples/react/dist/');
}

 }