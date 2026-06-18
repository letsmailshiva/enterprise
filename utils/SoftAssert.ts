/** Soft assert helper */
export default class SoftAssert {
  private errors: string[] = [];

  add(condition: boolean, message: string) {
    if (!condition) this.errors.push(message);
  }

  assertAll() {
    if (this.errors.length) {
      const msg = this.errors.join('\n');
      this.errors = [];
      throw new Error(`SoftAssert failures:\n${msg}`);
    }
  }
}
