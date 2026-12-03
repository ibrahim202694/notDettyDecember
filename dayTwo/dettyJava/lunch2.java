import java.util.Scanner;
public class GuessNumber {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int secretNumber = 25;
        int guess;

        do {
            System.out.print("Guess the number: ");
            guess = input.nextInt();

            if (guess > secretNumber) {
                System.out.println("Too high! Try again.");
            } else if (guess < secretNumber) {
                System.out.println("Too low! Try again.");
            } else {
                System.out.println("Congratulations! You got it right.");
            }

        } while (guess != secretNumber);

        input.close();
    }
}
